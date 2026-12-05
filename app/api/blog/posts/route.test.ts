import { describe, expect, it, vi } from 'vitest'
import { NextRequest } from 'next/server'
import { POST, PUT } from './route'

const insertSingleMock = vi.fn().mockResolvedValue({ data: { id: 'post-1' }, error: null })
const updateSingleMock = vi.fn().mockResolvedValue({ data: { id: 'post-1' }, error: null })

vi.mock('@/lib/supabase', () => ({
    supabase: {
        from: vi.fn(() => ({
            insert: vi.fn(() => ({
                select: vi.fn(() => ({
                    single: insertSingleMock,
                })),
            })),
            update: vi.fn(() => ({
                eq: vi.fn(() => ({
                    select: vi.fn(() => ({
                        single: updateSingleMock,
                    })),
                })),
            })),
        })),
    },
}))

vi.mock('@/lib/adminAuth', () => ({
    requireAdminAuth: vi.fn((req: NextRequest) => {
        if (req.headers.get('authorization') === 'Bearer valid-admin') return null
        return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })
    }),
}))

describe('/api/blog/posts admin mutations', () => {
    it('rejects unauthenticated POST requests with 401', async () => {
        const req = new NextRequest('http://localhost:3000/api/blog/posts', {
            method: 'POST',
            body: JSON.stringify({ title: 'Test', slug: 'test', body_html: '<p>Hi</p>' }),
        })
        const res = await POST(req)
        expect(res.status).toBe(401)
    })

    it('returns 400 when title, slug, or body_html are blank on POST', async () => {
        const req = new NextRequest('http://localhost:3000/api/blog/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer valid-admin',
            },
            body: JSON.stringify({ title: '   ', slug: 'valid-slug', body_html: '<p>Body</p>' }),
        })
        const res = await POST(req)
        expect(res.status).toBe(400)
        const json = await res.json()
        expect(json.error).toBe('Title, slug, and body_html are required')
    })

    it('returns 400 on malformed JSON body on PUT', async () => {
        const req = new NextRequest('http://localhost:3000/api/blog/posts?id=post-1', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer valid-admin',
            },
            body: '{bad-json',
        })
        const res = await PUT(req)
        expect(res.status).toBe(400)
    })

    it('accepts trimmed valid post payloads for authenticated admin POST', async () => {
        const req = new NextRequest('http://localhost:3000/api/blog/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer valid-admin',
            },
            body: JSON.stringify({
                title: '  Enterprise Integration Guide ',
                slug: 'enterprise-integration-guide',
                body_html: '<p>Technical architecture summary.</p>',
            }),
        })
        const res = await POST(req)
        expect(res.status).toBe(200)
        expect(insertSingleMock).toHaveBeenCalled()
    })
})
