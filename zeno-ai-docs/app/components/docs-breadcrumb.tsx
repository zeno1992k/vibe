'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRightIcon } from 'nextra/icons'
import { useConfig } from 'nextra-theme-docs'
import { useEffect, useRef, type ReactNode } from 'react'

interface BreadcrumbItem {
  children?: BreadcrumbItem[]
  frontMatter?: unknown
  name: string
  route: string
  title: ReactNode
}

function firstPageRoute(item: BreadcrumbItem): string | undefined {
  if ('frontMatter' in item) return item.route

  for (const child of item.children ?? []) {
    const route = firstPageRoute(child)
    if (route) return route
  }
}

export function DocsBreadcrumb() {
  const pathname = usePathname()
  const { activePath } = useConfig().normalizePagesResult

  const breadcrumb = useRef<HTMLElement>(null)
  useEffect(() => {
    // Nextra 4.6 generates these controls outside main without label props.
    const article = breadcrumb.current?.closest('article')
    if (!article) return
    const options = article.querySelector('button + button[aria-haspopup="listbox"]')
    if (options && !options.hasAttribute('aria-label')) {
      options.setAttribute('aria-label', '문서 복사 및 열기 옵션')
    }
    const date = article.querySelector(':scope > div > time')?.parentElement
    date?.setAttribute('role', 'region')
    date?.setAttribute('aria-label', '문서 수정일')
    const paging = article.querySelector(':scope > div:has(> a[title][href])')
    paging?.setAttribute('role', 'navigation')
    paging?.setAttribute('aria-label', '이전 문서와 다음 문서')
  }, [pathname])

  if (pathname === '/' || activePath.length < 2) return null

  return (
    <nav ref={breadcrumb} className="docs-breadcrumb" aria-label="현재 위치">
      {activePath.map((item, index) => {
        const isCurrent = index === activePath.length - 1
        const activeBranch = activePath[index + 1] ?? item
        const href = isCurrent
          ? undefined
          : firstPageRoute(activeBranch as BreadcrumbItem)

        return (
          <span className="docs-breadcrumb-item" key={`${item.route}-${item.name}`}>
            {index > 0 && (
              <ArrowRightIcon
                aria-hidden="true"
                className="docs-breadcrumb-separator"
                height="14"
              />
            )}
            {href ? (
              <Link href={href} prefetch={false}>
                {item.title}
              </Link>
            ) : (
              <span aria-current={isCurrent ? 'page' : undefined}>
                {item.title}
              </span>
            )}
          </span>
        )
      })}
    </nav>
  )
}
