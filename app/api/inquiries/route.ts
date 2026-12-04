import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { requireAdminAuth } from '@/lib/adminAuth'
import { sanitizeAnalyticsPath, type AttributionSnapshot } from '@/lib/attribution'
import { supabase } from '@/lib/supabase'

const RATE_LIMIT_WINDOW_MS = 60_000
const RATE_LIMIT_MAX_REQUESTS = 8
const IDEMPOTENCY_TTL_MS = 5 * 60_000

const ipHits = new Map<string, number[]>()
const recentIdempotencyKeys = new Map<string, number>()

function checkRateLimit(ip: string): boolean {
    const now = Date.now()
    const recent = (ipHits.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS)
    if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
        ipHits.set(ip, recent)
        return false
    }
    recent.push(now)
    ipHits.set(ip, recent)
    return true
}

function isDuplicateSubmission(key: string): boolean {
    const now = Date.now()
    for (const [k, expiresAt] of recentIdempotencyKeys.entries()) {
        if (expiresAt <= now) recentIdempotencyKeys.delete(k)
    }
    const existingExpiry = recentIdempotencyKeys.get(key)
    if (existingExpiry && existingExpiry > now) {
        return true
    }
    recentIdempotencyKeys.set(key, now + IDEMPOTENCY_TTL_MS)
    return false
}

function cleanOptionalText(val: unknown, maxLen = 120): string | null {
    if (typeof val !== 'string') return null
    const trimmed = val.trim()
    return trimmed ? trimmed.slice(0, maxLen) : null
}

export async function POST(request: Request) {
    try {
        const forwardedFor = request.headers.get('x-forwarded-for')
        const clientIp = forwardedFor ? forwardedFor.split(',')[0].trim() : 'local'
        if (!checkRateLimit(clientIp)) {
            return NextResponse.json(
                { error: 'Too many requests. Please wait a moment and try again.' },
                { status: 429 },
            )
        }

        const body = await request.json()
        const {
            name,
            email,
            company,
            topic,
            message,
            sourceUrl,
            hp,
            marketingConsent,
            leadCategory,
            role,
            industry,
            timeline,
            budgetRange,
            idempotencyKey,
            attribution,
        } = body

        const hasMarketingConsent = Boolean(marketingConsent)

        // Anti-spam honeypot verification
        if (hp) {
            return NextResponse.json({
                success: true,
                message: 'Inquiry received successfully',
            })
        }

        const trimmedName = typeof name === 'string' ? name.trim() : ''
        const trimmedEmail = typeof email === 'string' ? email.trim().toLowerCase() : ''
        const trimmedMessage = typeof message === 'string' ? message.trim() : ''

        if (!trimmedName || !trimmedEmail || !trimmedMessage) {
            return NextResponse.json(
                { error: 'Name, email, and message are required' },
                { status: 400 },
            )
        }

        // Email basic validation (SDG-04: allows corporate and personal domains without false rejection)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(trimmedEmail)) {
            return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
        }

        const resolvedTopic = cleanOptionalText(topic, 120) || 'Konsultasi Umum'
        const resolvedCategory = cleanOptionalText(leadCategory, 60) || 'consultation'
        const resolvedRole = cleanOptionalText(role, 80)
        const resolvedIndustry = cleanOptionalText(industry, 80)
        const resolvedTimeline = cleanOptionalText(timeline, 80)
        const resolvedBudget = cleanOptionalText(budgetRange, 80)
        const safeSourceUrl = sourceUrl ? sanitizeAnalyticsPath(String(sourceUrl)) : null

        const dedupSignature =
            cleanOptionalText(idempotencyKey, 120) ||
            `${trimmedEmail}|${resolvedTopic}|${trimmedMessage.slice(0, 80)}`

        if (isDuplicateSubmission(dedupSignature)) {
            return NextResponse.json({
                success: true,
                deduplicated: true,
                message: 'Inquiry already received',
            })
        }

        const parsedAttribution = (attribution ?? null) as AttributionSnapshot | null
        const lastTouch = parsedAttribution?.lastTouch ?? null
        const firstTouch = parsedAttribution?.firstTouch ?? null

        const qualificationLines = [
            resolvedRole ? `Role: ${resolvedRole}` : null,
            resolvedIndustry ? `Industry: ${resolvedIndustry}` : null,
            resolvedTimeline ? `Timeline: ${resolvedTimeline}` : null,
            resolvedBudget ? `Estimated Scale: ${resolvedBudget}` : null,
        ].filter((item): item is string => item !== null)

        const enrichedMessage =
            qualificationLines.length > 0
                ? `[Qualification] ${qualificationLines.join(' | ')}\n\n${trimmedMessage}`
                : trimmedMessage

        const createdAt = new Date().toISOString()

        const coreInquiryData = {
            name: trimmedName,
            email: trimmedEmail,
            company: cleanOptionalText(company, 160),
            topic: resolvedTopic,
            message: enrichedMessage,
            source_url: safeSourceUrl,
            status: 'new',
            created_at: createdAt,
        }

        const extendedInquiryData = {
            ...coreInquiryData,
            lead_category: resolvedCategory,
            role: resolvedRole,
            industry: resolvedIndustry,
            timeline: resolvedTimeline,
            budget_range: resolvedBudget,
            marketing_consent: hasMarketingConsent,
            idempotency_key: cleanOptionalText(idempotencyKey, 120),
            utm_source: cleanOptionalText(lastTouch?.utmSource, 120),
            utm_medium: cleanOptionalText(lastTouch?.utmMedium, 120),
            utm_campaign: cleanOptionalText(lastTouch?.utmCampaign, 120),
            utm_content: cleanOptionalText(lastTouch?.utmContent, 120),
            utm_term: cleanOptionalText(lastTouch?.utmTerm, 120),
            referrer: cleanOptionalText(lastTouch?.referrer, 200),
            landing_page: cleanOptionalText(firstTouch?.landingPage, 160),
            first_touch_json: firstTouch,
            last_touch_json: lastTouch,
        }

        // SDG-09: Never log PII (name, email, free-text message) to production server stdout
        if (process.env.NODE_ENV !== 'production') {
            console.log('[Inquiry Received - Dev]', {
                category: resolvedCategory,
                topic: resolvedTopic,
                source_url: safeSourceUrl,
            })
        } else {
            console.info('[Inquiry Accepted]', {
                category: resolvedCategory,
                source_url: safeSourceUrl,
                created_at: createdAt,
            })
        }

        // Resilient persistence: attempt extended schema first, fallback to core columns if migration not yet applied
        const { error: extError } = await supabase.from('inquiries').insert([extendedInquiryData])
        if (extError) {
            const { error: fallbackError } = await supabase.from('inquiries').insert([coreInquiryData])
            if (fallbackError) {
                console.warn('[Inquiry Supabase Warning] Could not insert inquiry:', fallbackError.message)
            }
        }

        const notificationText = [
            'Ada inquiry baru dari website:',
            '',
            `Kategori: ${resolvedCategory}`,
            `Nama: ${coreInquiryData.name}`,
            `Email: ${coreInquiryData.email}`,
            `Perusahaan: ${coreInquiryData.company || '-'}`,
            resolvedRole ? `Peran/Jabatan: ${resolvedRole}` : null,
            resolvedTimeline ? `Target Waktu: ${resolvedTimeline}` : null,
            resolvedBudget ? `Skala/Anggaran: ${resolvedBudget}` : null,
            `Topik: ${coreInquiryData.topic}`,
            `Halaman Asal: ${coreInquiryData.source_url || '-'}`,
            lastTouch?.utmSource ? `UTM Source: ${lastTouch.utmSource} / ${lastTouch.utmMedium || '-'}` : null,
            `Izin Marketing Opt-In: ${hasMarketingConsent ? 'Ya' : 'Tidak'}`,
            '',
            'Pesan:',
            trimmedMessage,
        ]
            .filter((line): line is string => line !== null)
            .join('\n')

        // Optional: Dispatch email via Resend if RESEND_API_KEY is configured
        if (process.env.RESEND_API_KEY) {
            try {
                await fetch('https://api.resend.com/emails', {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        from: 'Sundawa Inquiries <inquiries@sundawa.net>',
                        to: [process.env.INQUIRY_NOTIFICATION_EMAIL || 'contact@sundawa.net'],
                        subject: `[Lead Baru] ${coreInquiryData.topic} - ${coreInquiryData.company || coreInquiryData.name}`,
                        text: notificationText,
                    }),
                })
            } catch (mailErr) {
                console.warn('[Inquiry Mail Warning] Could not dispatch email via Resend:', mailErr)
            }
        }

        // Optional: Dispatch CRM / Slack / Discord webhook if INQUIRY_WEBHOOK_URL or CRM_WEBHOOK_URL is configured
        const webhookUrl = process.env.CRM_WEBHOOK_URL || process.env.INQUIRY_WEBHOOK_URL
        if (webhookUrl) {
            try {
                await fetch(webhookUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        content: `**[Lead Baru — ${resolvedCategory}]** ${coreInquiryData.topic}\n**Nama:** ${coreInquiryData.name}\n**Perusahaan:** ${coreInquiryData.company || '-'}\n**Source:** ${coreInquiryData.source_url || '-'}`,
                        inquiry: extendedInquiryData,
                    }),
                })
            } catch (webhookErr) {
                console.warn('[Inquiry Webhook Warning] Could not dispatch to webhook:', webhookErr)
            }
        }

        return NextResponse.json({
            success: true,
            message: 'Inquiry received successfully',
            inquiry: {
                ...coreInquiryData,
                lead_category: resolvedCategory,
            },
        })
    } catch (err) {
        console.error('[Inquiry Error]', err instanceof Error ? err.message : 'Unknown error')
        return NextResponse.json(
            { error: 'Internal server error processing inquiry' },
            { status: 500 },
        )
    }
}

export async function GET(request: NextRequest) {
    const unauthorized = requireAdminAuth(request)
    if (unauthorized) return unauthorized

    const { data, error } = await supabase
        .from('inquiries')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ data: data || [] })
}
