import { NextRequest, NextResponse } from 'next/server'
import { requireAdminAuth } from '@/lib/adminAuth'
import { supabase } from '@/lib/supabase'

// GET - List all posts
export async function GET() {
    const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data || [])
}

type PostInput = {
    title: string
    slug: string
    excerpt: string | null
    body_html: string
    main_image_url: string | null
    published_at: string | null
}

async function parsePostInput(
    request: NextRequest,
): Promise<{ data: PostInput } | { error: NextResponse }> {
    let body: Record<string, unknown>
    try {
        body = (await request.json()) as Record<string, unknown>
    } catch {
        return { error: NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 }) }
    }

    const title = typeof body.title === 'string' ? body.title.trim() : ''
    const slug = typeof body.slug === 'string' ? body.slug.trim() : ''
    const excerpt =
        typeof body.excerpt === 'string' && body.excerpt.trim() ? body.excerpt.trim() : null
    const body_html = typeof body.body_html === 'string' ? body.body_html.trim() : ''
    const main_image_url =
        typeof body.main_image_url === 'string' && body.main_image_url.trim()
            ? body.main_image_url.trim()
            : null
    const published_at =
        typeof body.published_at === 'string' && body.published_at.trim()
            ? body.published_at.trim()
            : null

    if (!title || !slug || !body_html) {
        return {
            error: NextResponse.json(
                { error: 'Title, slug, and body_html are required' },
                { status: 400 },
            ),
        }
    }

    return { data: { title, slug, excerpt, body_html, main_image_url, published_at } }
}

// POST - Create a new post
export async function POST(request: NextRequest) {
    const unauthorized = requireAdminAuth(request)
    if (unauthorized) return unauthorized

    const parsed = await parsePostInput(request)
    if ('error' in parsed) return parsed.error

    const { data, error } = await supabase
        .from('posts')
        .insert(parsed.data)
        .select()
        .single()

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data)
}

// PUT - Update an existing post
export async function PUT(request: NextRequest) {
    const unauthorized = requireAdminAuth(request)
    if (unauthorized) return unauthorized

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
        return NextResponse.json({ error: 'Post ID is required' }, { status: 400 })
    }

    const parsed = await parsePostInput(request)
    if ('error' in parsed) return parsed.error

    const { data, error } = await supabase
        .from('posts')
        .update({
            ...parsed.data,
            updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single()

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data)
}

// DELETE - Delete a post
export async function DELETE(request: NextRequest) {
    const unauthorized = requireAdminAuth(request)
    if (unauthorized) return unauthorized

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
        return NextResponse.json({ error: 'Post ID is required' }, { status: 400 })
    }

    const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', id)

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true })
}
