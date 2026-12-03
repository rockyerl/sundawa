let pendingSectionHash: string | null = null

export function setPendingSectionHash(hash: string | null) {
    if (!hash) {
        pendingSectionHash = null
        return
    }
    pendingSectionHash = hash.replace(/^#/, '')
}

export function scrollToPendingOrLocationHash(): boolean {
    if (typeof window === 'undefined') return false
    const id = pendingSectionHash || window.location.hash.replace(/^#/, '')
    if (!id) return false

    const target = document.getElementById(id)
    if (!target) return false

    pendingSectionHash = null
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    return true
}
