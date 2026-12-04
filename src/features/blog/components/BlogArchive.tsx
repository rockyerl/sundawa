'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import type { Post } from '@/lib/types'
import { usePathname, useRouter } from '@/src/i18n/navigation'
import { SubpageNav } from '@/src/shared/ui'
import BlogCard from './BlogCard'
import { resolvePostCluster, type BlogClusterKey } from './BlogPostDetail'

interface BlogArchiveProps {
    posts: Post[]
    initialQuery: string
    translations: {
        navBack: string
        navTitle: string
        eyebrow: string
        title: string
        subtitle: string
        empty: string
        readMore: string
        searchPlaceholder: string
    }
}

const CLUSTER_KEYS: Array<'all' | BlogClusterKey> = [
    'all',
    'modernization',
    'integration',
    'customSystems',
    'engineeringLeadership',
]

export default function BlogArchive({ posts, initialQuery, translations }: BlogArchiveProps) {
    const tBlog = useTranslations('blog')
    const router = useRouter()
    const pathname = usePathname()
    const [query, setQuery] = useState(initialQuery)
    const [activeCluster, setActiveCluster] = useState<'all' | BlogClusterKey>('all')
    const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined)

    // Debounced URL update on query change without requiring top-level useSearchParams()
    useEffect(() => {
        timerRef.current = setTimeout(() => {
            if (typeof window === 'undefined') return
            const params = new URLSearchParams(window.location.search)
            const currentQ = params.get('q') ?? ''
            const nextQ = query.trim()
            if (currentQ === nextQ) return

            if (nextQ) {
                params.set('q', nextQ)
            } else {
                params.delete('q')
            }
            const qs = params.toString()
            router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
        }, 300)
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current)
        }
    }, [query, pathname, router])

    const effectiveQuery = query.trim()
    const isSearching = effectiveQuery.length > 0

    const filteredPosts = useMemo(() => {
        return posts.filter((post) => {
            if (activeCluster !== 'all' && resolvePostCluster(post) !== activeCluster) {
                return false
            }
            if (!effectiveQuery) return true
            const q = effectiveQuery.toLowerCase()
            const titleMatch = post.title.toLowerCase().includes(q)
            const excerptMatch = post.excerpt?.toLowerCase().includes(q) ?? false
            const bodyText = post.body_html.replace(/<[^>]*>/g, '').toLowerCase()
            const bodyMatch = bodyText.includes(q)
            return titleMatch || excerptMatch || bodyMatch
        })
    }, [posts, effectiveQuery, activeCluster])

    return (
        <main className="relative min-h-screen pb-16 md:pb-24" style={{ background: '#0E1E30' }}>
            <SubpageNav
                backLabel={translations.navBack}
                titleLabel={translations.navTitle}
                backHref="/"
            />
            <div className="container-main pt-10 md:pt-14">
                {/* Header */}
                <div className="mb-10 flex flex-col items-center text-center md:mb-14">
                    <div className="mb-4 flex items-center gap-3">
                        <div className="h-px w-8 bg-[#DBC977]/40" aria-hidden="true" />
                        <span className="text-[10px] font-bold tracking-[0.35em] text-[#DBC977]/75 uppercase">
                            {translations.eyebrow}
                        </span>
                        <div className="h-px w-8 bg-[#DBC977]/40" aria-hidden="true" />
                    </div>
                    <h1 className="text-3xl font-black tracking-tight break-words text-[#F8F8F8] md:text-5xl">
                        {translations.title}
                    </h1>
                    <p className="mt-4 max-w-xl text-sm text-[#F8F8F8]/70 md:text-base">
                        {translations.subtitle}
                    </p>
                </div>

                {/* Topical Cluster Filter Bar (SDG-01 & SDG-08) */}
                <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
                    {CLUSTER_KEYS.map((clusterKey) => {
                        const active = activeCluster === clusterKey
                        const label =
                            clusterKey === 'all'
                                ? tBlog('clusterAll')
                                : tBlog(`clusters.${clusterKey}`)
                        return (
                            <button
                                key={clusterKey}
                                type="button"
                                onClick={() => setActiveCluster(clusterKey)}
                                aria-pressed={active}
                                className={`min-h-[40px] cursor-pointer border px-3.5 py-1.5 text-[0.68rem] font-extrabold tracking-[0.14em] uppercase transition-colors ${
                                    active
                                        ? 'border-gold bg-gold text-navy'
                                        : 'border-gold/20 bg-navy/80 text-cream/75 hover:border-gold/50 hover:text-cream'
                                }`}
                            >
                                {label}
                            </button>
                        )
                    })}
                </div>

                {/* Search Input */}
                <div className="mx-auto mb-8 max-w-xl md:mb-10">
                    <div className="relative">
                        <input
                            id="blog-search"
                            name="q"
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder={translations.searchPlaceholder}
                            aria-label={translations.searchPlaceholder}
                            autoComplete="off"
                            autoCorrect="off"
                            spellCheck={false}
                            className="w-full rounded-xl px-5 py-3.5 text-sm text-[#F8F8F8] outline-none transition-colors focus:ring-2 focus:ring-[#DBC977]/60"
                            style={{
                                background: 'rgba(248,248,248,0.05)',
                                border: '1px solid rgba(219,201,119,0.2)',
                            }}
                        />
                        {query.trim() && (
                            <button
                                type="button"
                                onClick={() => setQuery('')}
                                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-lg leading-none text-[#F8F8F8]/75 transition-colors hover:text-[#F8F8F8]"
                                aria-label="Clear search"
                            >
                                ×
                            </button>
                        )}
                    </div>
                    {isSearching && (
                        <p className="mt-3 text-center text-xs text-[#F8F8F8]/75">
                            {filteredPosts.length > 0
                                ? tBlog('searchResultsCount', {
                                      count: filteredPosts.length,
                                      query: effectiveQuery,
                                  })
                                : ''}
                        </p>
                    )}
                </div>

                {!filteredPosts.length ? (
                    <div
                        className="flex flex-col items-center justify-center rounded-2xl py-16 text-center"
                        style={{
                            background: 'rgba(248,248,248,0.03)',
                            border: '1px dashed rgba(219,201,119,0.2)',
                        }}
                    >
                        <p className="text-sm text-[#F8F8F8]/75">
                            {isSearching
                                ? tBlog('searchNoResults', { query: effectiveQuery })
                                : translations.empty}
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
                        {filteredPosts.map((post) => (
                            <BlogCard
                                key={post.id}
                                post={post}
                                readMoreLabel={translations.readMore}
                            />
                        ))}
                    </div>
                )}
            </div>
        </main>
    )
}
