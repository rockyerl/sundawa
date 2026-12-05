import { describe, expect, it, vi } from 'vitest'
import { NextRequest } from 'next/server'
import { POST } from './route'

const uploadMock = vi.fn().mockResolvedValue({ error: null })
const getPublicUrlMock = vi.fn(() => ({
    data: { publicUrl: 'https://xruymvsjvwumlpwisiht.supabase.co/storage/v1/object/public/blog-images/mock.png' },
}))

vi.mock('@/lib/supabase', () => ({
    supabase: {
        storage: {
            from: vi.fn(() => ({
                upload: uploadMock,
                getPublicUrl: getPublicUrlMock,
            })),
        },
    },
}))

vi.mock('@/lib/adminAuth', () => ({
    requireAdminAuth: vi.fn((req: NextRequest) => {
        if (req.headers.get('authorization') === 'Bearer valid-admin') return null
        return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })
    }),
}))

describe('POST /api/blog/upload', () => {
    it('blocks SVG uploads (image/svg+xml) with 400 to prevent stored XSS vectors', async () => {
        const formData = new FormData()
        formData.append(
            'file',
            new File(['<svg><script>alert(1)</script></svg>'], 'evil.svg', {
                type: 'image/svg+xml',
            }),
        )
        const req = new NextRequest('http://localhost:3000/api/blog/upload', {
            method: 'POST',
            headers: { Authorization: 'Bearer valid-admin' },
            body: formData,
        })

        const res = await POST(req)
        expect(res.status).toBe(400)
        const json = await res.json()
        expect(json.error).toContain('PNG, JPEG, WebP, or AVIF')
    })

    it('accepts safe PNG raster uploads with canonical extension mapping', async () => {
        const formData = new FormData()
        formData.append(
            'file',
            new File([new Uint8Array([137, 80, 78, 71])], 'diagram.png.exe', {
                type: 'image/png',
            }),
        )
        const req = new NextRequest('http://localhost:3000/api/blog/upload', {
            method: 'POST',
            headers: { Authorization: 'Bearer valid-admin' },
            body: formData,
        })

        const res = await POST(req)
        expect(res.status).toBe(200)
        const [uploadedName] = uploadMock.mock.calls[0] as [string]
        expect(uploadedName).toMatch(/\.png$/)
    })
})
