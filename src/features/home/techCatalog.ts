import type { Tech, TechCategory } from './tech'

const svg = (color: string, body: string) => `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="${color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${body}</svg>`
const mono = (color: string, label: string, size = 10.5) => `<svg viewBox="0 0 24 24" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect x="1.5" y="1.5" width="21" height="21" rx="4" fill="none" stroke="${color}" stroke-width="1.6"/><text x="12" y="15.5" text-anchor="middle" fill="${color}" font-family="Montserrat,sans-serif" font-weight="800" font-size="${size}">${label}</text></svg>`

const javaSvg = svg('#ED8B00', '<path d="M17 8h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M5 8h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V8Z"/><path d="M9 2c1.2 1.2 1.2 2.4 0 3.6"/><path d="M13 2c1.2 1.2 1.2 2.4 0 3.6"/><path d="M4 22h14"/>')
const hardhat = `<svg viewBox="0 0 24 24" fill="#FFF100" xmlns="http://www.w3.org/2000/svg"><path d="M12 1C8 1 4.5 4 4.5 8v.5C3 9 2 10.1 2 11.5V13h20v-1.5C22 10.1 21 9 19.5 8.5V8C19.5 4 16 1 12 1zm0 2c3 0 5.5 2.2 5.5 5H6.5C6.5 5.2 9 3 12 3zM2 14v1c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-1H2z"/></svg>`
const openZeppelin = `<svg viewBox="0 0 24 24" fill="#4E5EE4" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L2 7v5c0 5.25 4.25 10.15 10 11.35C17.75 22.15 22 17.25 22 12V7L12 2zm0 2.18l8 4.07V12c0 4.34-3.46 8.48-8 9.71C7.46 20.48 4 16.34 4 12V8.25l8-4.07zM11 7v6l5.25 3.15.75-1.23-4.5-2.67V7H11z"/></svg>`
const ethereumSvg = `<svg viewBox="0 0 24 24" fill="#627EEA" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L5.5 12.2 12 16l6.5-3.8L12 2zm0 15.5L5.5 13.7 12 22l6.5-8.3L12 17.5z"/></svg>`

export const techs: Tech[] = [
    { name: 'Laravel', color: '#FF2D20', category: 'Backend', svgIcon: svg('#FF2D20', '<path d="M4 7l5-3 5 3v6l-5 3-5-3V7z"/><path d="M14 10l6 3.5v4.5l-5 3-6-3.5"/>') },
    { name: 'Node.js', color: '#539E43', category: 'Backend', svgIcon: svg('#539E43', '<path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z"/><path d="M9.5 15V9l5 6V9"/>') },
    { name: 'Go', color: '#00ADD8', category: 'Backend', svgIcon: mono('#00ADD8', 'GO', 9.5) },
    { name: '.NET', color: '#8A6EFF', category: 'Backend', svgIcon: mono('#8A6EFF', '.NET', 7.5) },
    { name: 'Python', color: '#4B8BBE', category: 'Backend', svgIcon: svg('#4B8BBE', '<path d="M9 6.5C9 4.8 10.3 4 12 4s3 .8 3 2.5v3H8.5C6.8 9.5 6 10.8 6 12.5S6.8 15.5 8.5 15.5H10"/><path d="M15 17.5c0 1.7-1.3 2.5-3 2.5s-3-.8-3-2.5v-3h6.5c1.7 0 2.5-1.3 2.5-3s-.8-3-2.5-3H14"/>') },
    { name: 'Java', color: '#ED8B00', category: 'Backend', svgIcon: javaSvg },
    { name: 'Flutter', color: '#54C5F8', category: 'Mobile', svgIcon: svg('#54C5F8', '<path d="M14 3L5 12l3 3 12-12h-6z"/><path d="M14 13l-3.5 3.5 3.5 3.5h6l-3.5-3.5 3.5-3.5h-6z"/>') },
    { name: 'Kotlin', color: '#9D79FF', category: 'Mobile', svgIcon: svg('#9D79FF', '<path d="M4 4h16L12 12l8 8H4V4z"/>') },
    { name: 'Next.js', color: '#F8F8F8', category: 'Frontend', svgIcon: svg('#F8F8F8', '<circle cx="12" cy="12" r="9"/><path d="M9 16V8l7 10"/><path d="M15 8v4"/>') },
    { name: 'React', color: '#61DAFB', category: 'Frontend', svgIcon: svg('#61DAFB', '<circle cx="12" cy="12" r="2" fill="#61DAFB"/><ellipse cx="12" cy="12" rx="9" ry="3.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)"/>') },
    { name: 'Vue.js', color: '#4FC08D', category: 'Frontend', svgIcon: svg('#4FC08D', '<path d="M3 5h4.5L12 13l4.5-8H21L12 20.5 3 5z"/><path d="M7.5 5l4.5 7.5L16.5 5"/>') },
    { name: 'TypeScript', color: '#5CA8F2', category: 'Frontend', svgIcon: mono('#5CA8F2', 'TS', 9.5) },
    { name: 'MySQL', color: '#6098C4', category: 'Database', svgIcon: svg('#6098C4', '<ellipse cx="12" cy="6" rx="7.5" ry="2.8"/><path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6"/><path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>') },
    { name: 'PostgreSQL', color: '#5A8EC2', category: 'Database', svgIcon: svg('#5A8EC2', '<ellipse cx="12" cy="6" rx="7.5" ry="2.8"/><path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6"/><path d="M9.5 12h5"/>') },
    { name: 'Redis', color: '#EF5350', category: 'Database', svgIcon: svg('#EF5350', '<path d="M12 4l8 3.5-8 3.5-8-3.5L12 4z"/><path d="M4 12l8 3.5 8-3.5"/><path d="M4 16.5L12 20l8-3.5"/>') },
    { name: 'Docker', color: '#42A5F5', category: 'DevOps', svgIcon: svg('#42A5F5', '<rect x="5" y="9" width="3" height="3"/><rect x="9" y="9" width="3" height="3"/><rect x="13" y="9" width="3" height="3"/><rect x="9" y="5" width="3" height="3"/><path d="M3 14h17c-.5 4-4 6-9.5 6S3.5 18 3 14z"/>') },
    { name: 'Kubernetes', color: '#5C8FF5', category: 'DevOps', svgIcon: svg('#5C8FF5', '<polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v6.5M20 7.5l-5.5 3M20 16.5l-5.5-3M12 21v-6.5M4 16.5l5.5-3M4 7.5l5.5 3"/>') },
    { name: 'NGINX', color: '#26A65B', category: 'DevOps', svgIcon: mono('#26A65B', 'N', 11) },
    { name: 'GitHub Actions', color: '#4CA3FF', category: 'DevOps', svgIcon: svg('#4CA3FF', '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="12" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M6 8.5v7M8.5 7l7 4M8.5 17l7-4"/>') },
    { name: 'Solidity', color: '#B0B8C4', category: 'Web3', svgIcon: svg('#B0B8C4', '<path d="M12 2l5 8-5 8-5-8 5-8z"/><path d="M7 14l5 8 5-8"/>') },
    { name: 'Ethereum', color: '#7D95F2', category: 'Web3', svgIcon: ethereumSvg },
    { name: 'Web3.js', color: '#F1783A', category: 'Web3', svgIcon: mono('#F1783A', 'W3', 9.5) },
    { name: 'Hardhat', color: '#FFF100', category: 'Web3', svgIcon: hardhat },
    { name: 'OpenZeppelin', color: '#6E7CF2', category: 'Web3', svgIcon: openZeppelin },
]

export const categories: TechCategory[] = [
    { name: 'Backend', color: '#FF2D20', count: 6, svgIcon: svg('#FF2D20', '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/>') },
    { name: 'Mobile', color: '#54C5F8', count: 2, svgIcon: svg('#54C5F8', '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>') },
    { name: 'Frontend', color: '#61DAFB', count: 4, svgIcon: svg('#61DAFB', '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/>') },
    { name: 'Database', color: '#6098C4', count: 3, svgIcon: svg('#6098C4', '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/>') },
    { name: 'DevOps', color: '#26A65B', count: 4, svgIcon: svg('#26A65B', '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>') },
    { name: 'Web3', color: '#7D95F2', count: 5, svgIcon: ethereumSvg },
]
