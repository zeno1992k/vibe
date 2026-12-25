'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { Button, Typography } from '@montage-ui/core'
import { IconArrowRight, IconChevronRight } from '@montage-ui/icon'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BrandLogo } from './brand-logo'
import { MontageScope } from './montage-scope'
import {
  SiDaisyui,
  SiJavascript,
  SiNextdotjs,
  SiRadixui,
  SiReact,
  SiShadcnui,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'
import { TbBook, TbCode, TbWorldWww, TbCpu, TbBrain, TbLayout } from 'react-icons/tb'
import styles from './home-library.module.css'
// content/ 폴더를 스캔해 자동 생성되는 데이터 (scripts/gen-home-data.js — npm run dev/build 시 갱신)
import homeData from './home-data.json'

type PreviewKind = 'code' | 'browser' | 'sets' | 'chart' | 'sql'
type AccentColor = 'blue' | 'green' | 'red' | 'amber'
type Series = {
  title: string
  description: string
  href: string
  documentCount: number
  preview: PreviewKind
  accent: AccentColor
}

type SeriesGroup = {
  title: string
  description: string
  order: string
  series: Series[]
}

type Logo = { Icon: typeof SiReact; color: string }

const techLogos = [
  { label: 'JavaScript', Icon: SiJavascript, color: '#d4a900' },
  { label: '웹 API', Icon: TbCode, color: '#16865c' },
  { label: '네트워크', Icon: TbCpu, color: '#4678cf' },
  { label: '인공지능', Icon: TbBrain, color: '#9463cb' },
]
const groups = homeData.groups as SeriesGroup[]

const groupIcons: Record<string, Logo['Icon']> = {
  programming: TbCode,
  software: TbLayout,
  infra: TbCpu,
  ai: TbBrain,
  me: TbWorldWww,
  clones: TbBook,
  toy: TbCpu,
}

// 과목 폴더명 → 카드 로고
const seriesLogos: Record<string, Logo> = {
  javascript: techLogos[0],
  api: techLogos[1],
  network: techLogos[2],
  llm: techLogos[3],
  portfolio: { Icon: TbWorldWww, color: '#246beb' },
  'national-library-of-korea': { Icon: TbBook, color: '#00705f' },
  'mini-browser': { Icon: TbCpu, color: '#915100' },
  web_apis: { Icon: TbWorldWww, color: '#d4a900' },
  coding_test: { Icon: TbCode, color: '#d4a900' },
  typescript_fundamentals: { Icon: SiTypescript, color: '#3178c6' },
  typescript_2: { Icon: SiTypescript, color: '#3178c6' },
  typescript_3: { Icon: SiTypescript, color: '#3178c6' },
  react_1: { Icon: SiReact, color: '#149eca' },
  react_2: { Icon: SiReact, color: '#149eca' },
  react_3: { Icon: SiReact, color: '#149eca' },
  nextjs_1: { Icon: SiNextdotjs, color: 'var(--icon-neutral)' },
  nextjs_2: { Icon: SiNextdotjs, color: 'var(--icon-neutral)' },
  nextjs_3: { Icon: SiNextdotjs, color: 'var(--icon-neutral)' },
  tailwind_css: { Icon: SiTailwindcss, color: '#06b6d4' },
  shadcn_ui: { Icon: SiShadcnui, color: 'var(--icon-neutral)' },
  radix_ui: { Icon: SiRadixui, color: 'var(--icon-neutral)' },
  daisy_ui: { Icon: SiDaisyui, color: '#1ad1a5' },
}

function seriesLogo(href: string): Logo {
  const slug = decodeURIComponent(href).split('/').filter(Boolean).slice(-2)[0] ?? ''
  return seriesLogos[slug] ?? { Icon: TbBook, color: '#4b5563' }
}
const visibleLogos = groups.flatMap(group => group.series.map(series => ({
  ...seriesLogo(series.href),
  label: series.title,
})))
const tickerLogos = Array.from(
  { length: Math.max(1, Math.ceil(10 / Math.max(1, visibleLogos.length))) },
  () => visibleLogos,
).flat()

const portfolioHref = groups.flatMap(group => group.series).find(series => series.href.startsWith('/me/portfolio/'))?.href
const firstDocHref = groups[0]?.series[0]?.href ?? '#series'
const seriesTotal = groups.reduce((n, g) => n + g.series.length, 0)

function GridJunctions({ bottom = false, top = false }: { bottom?: boolean; top?: boolean }) {
  return (
    <>
      {top && <span aria-hidden="true" className={`${styles.gridJunction} ${styles.gridJunctionLeft} ${styles.gridJunctionTop}`} data-grid-junction />}
      {top && <span aria-hidden="true" className={`${styles.gridJunction} ${styles.gridJunctionRight} ${styles.gridJunctionTop}`} data-grid-junction />}
      {bottom && <span aria-hidden="true" className={`${styles.gridJunction} ${styles.gridJunctionLeft} ${styles.gridJunctionBottom}`} data-grid-junction />}
      {bottom && <span aria-hidden="true" className={`${styles.gridJunction} ${styles.gridJunctionRight} ${styles.gridJunctionBottom}`} data-grid-junction />}
    </>
  )
}
export function HomeLanding() {
  const rootRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pauseOnReduce = () => { if (motion.matches) video.pause() }
    if (!motion.matches) void video.play().catch(() => setPlaying(false))
    motion.addEventListener('change', pauseOnReduce)
    return () => motion.removeEventListener('change', pauseOnReduce)
  }, [])

  const [query, setQuery] = useState('')
  const [activeGroup, setActiveGroup] = useState('all')

  const filteredGroups = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('ko-KR')

    return groups.flatMap((group) => {
      if (activeGroup !== 'all' && activeGroup !== group.order) return []

      const series = group.series.filter((item) => {
        if (!normalizedQuery) return true
        return `${group.title} ${group.description} ${item.title} ${item.description}`
          .toLocaleLowerCase('ko-KR')
          .includes(normalizedQuery)
      })

      return series.length ? [{ ...group, series }] : []
    })
  }, [activeGroup, query])

  const resultTotal = filteredGroups.reduce((total, group) => total + group.series.length, 0)
  useEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.registerPlugin(ScrollTrigger)

    const context = gsap.context(() => {
      gsap
        .timeline({ defaults: { duration: 0.6, ease: 'power2.out' } })
        .from('[data-gsap="overview-copy"]', { y: 14 })
        .from('[data-gsap="overview-panel"]', { y: 14 }, 0.08)

      gsap.utils.toArray<HTMLElement>('[data-gsap="scroll-reveal"]').forEach((element) => {
        gsap.from(element, {
          y: 18,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 84%',
            once: true,
          },
        })
      })
    }, root)

    return () => context.revert()
  }, [])

  useEffect(() => {
    document.body.classList.add('home-page')
    const junctions = rootRef.current?.querySelectorAll<HTMLElement>('[data-grid-junction]') ?? []
    let lastRotation = 0

    const rotateJunctions = () => {
      const now = window.performance.now()
      if (now - lastRotation < 650) return
      lastRotation = now

      junctions.forEach((junction) => {
        delete junction.dataset.active
        void junction.offsetWidth
        junction.dataset.active = 'true'
      })
    }

    window.addEventListener('scroll', rotateJunctions, { passive: true })
    return () => {
      window.removeEventListener('scroll', rotateJunctions)
      document.body.classList.remove('home-page')
    }
  }, [])

  const scrollToLibrary = () => {
    const catalog = document.getElementById('series')
    catalog?.focus({ preventScroll: true })
    catalog?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <MontageScope>
      <div ref={rootRef} className={`home-landing ${styles.home}`}>
        <div className={styles.frame}>
          <section className={styles.overview} aria-labelledby="home-title">
            <div className={styles.overviewCopy} data-gsap="overview-copy">
              <div className={styles.brandEyebrow}>
                <BrandLogo priority size={24} />
                <span>ZENO AI DOCS</span>
                <small>PERSONAL WIKI</small>
              </div>
              <Typography as="h1" id="home-title" variant="title1" weight="bold">
                AI와 함께 쓰는 개발 위키
              </Typography>
              <Typography as="p" variant="body2" color="semantic.label.alternative">
                프로젝트를 만들며 마주한 문제와 해결 과정, 그 안에서 배운 기술과 원리를 기록합니다.
              </Typography>
              <div className={styles.actions}>
                <Button className={styles.primaryAction} size="large" trailingContent={<IconArrowRight aria-hidden="true" />} onClick={scrollToLibrary}>
                  위키 목차
                </Button>
                <Link className={styles.secondaryAction} href={firstDocHref}>첫 문서 읽기</Link>
              </div>
            </div>

            <div className={styles.overviewMedia} data-gsap="overview-panel">
              <video ref={videoRef} className={styles.overviewVideo} aria-hidden="true" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} loop muted playsInline preload="metadata">
                <source src="/pong-work.mp4" type="video/mp4" />
              </video>
              <button type="button" className={styles.motionButton} onClick={() => {
                const video = videoRef.current
                if (!video) return
                if (video.paused) void video.play().catch(() => setPlaying(false))
                else video.pause()
              }}>
                {playing ? '움직임 일시정지' : '움직임 재생'}
              </button>
            </div>
            <GridJunctions bottom />
          </section>

          <section className={styles.catalog} id="series" tabIndex={-1} aria-labelledby="series-title">
            <header className={styles.catalogHeader} data-gsap="scroll-reveal">
              <div>
                <Typography as="span" variant="label2" weight="bold" color="semantic.primary.normal">INDEX</Typography>
                <Typography as="h2" id="series-title" variant="title2" weight="bold">주제별 기록</Typography>
                <Typography as="p" variant="body2" color="semantic.label.alternative">포트폴리오, 국립중앙도서관, 미니 브라우저의 구현 과정을 프로젝트별로 모았습니다.</Typography>
              </div>
              <div className={styles.libraryTotal} aria-label={`전체 ${seriesTotal}개 시리즈`}>
                <strong>{seriesTotal}</strong>
                <span>SERIES</span>
              </div>
            </header>

            <div className={styles.catalogTools} data-gsap="scroll-reveal">
              <label htmlFor="wiki-search">시리즈 검색</label>
              <input id="wiki-search" ref={searchRef} className={styles.searchField}
                type="search" value={query} onChange={event => setQuery(event.target.value)}
                placeholder="기술명이나 프로젝트명 검색" />
              <div className={styles.filters} role="group" aria-label="분야 필터">
                <button type="button" aria-pressed={activeGroup === 'all'} onClick={() => setActiveGroup('all')}>전체</button>
                {groups.map((group) => (
                  <button type="button" key={group.order} aria-pressed={activeGroup === group.order} onClick={() => setActiveGroup(group.order)}>
                    {group.title}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.resultMeta} aria-live="polite">
              <span>{activeGroup === 'all' ? '전체 분야' : groups.find((group) => group.order === activeGroup)?.title}</span>
              <strong>{resultTotal}개 시리즈</strong>
            </div>

            {filteredGroups.map((group) => {
              const topic = group.series[0].href.split('/')[1]
              const GroupIcon = groupIcons[topic] ?? TbBook
              return (
                <section className={styles.group} data-topic={topic} data-gsap="scroll-reveal" key={group.title} aria-labelledby={`group-${group.order}`}>
                  <span className={`${styles.groupJoint} ${styles.groupJointLeft}`} aria-hidden="true" data-grid-junction />
                  <span className={`${styles.groupJoint} ${styles.groupJointRight}`} aria-hidden="true" data-grid-junction />
                  <header className={styles.groupHeader}>
                    <div className={styles.groupTitle}>
                      <GroupIcon aria-hidden="true" className={styles.groupLogo} />
                      <div>
                        <span className={styles.groupMeta}>
                          <b>{group.order}</b>
                          <small>{group.description}</small>
                        </span>
                        <h3 id={`group-${group.order}`}>{group.title}</h3>
                      </div>
                    </div>
                  </header>
                  <div className={styles.seriesGrid}>
                    {group.series.map((series) => (
                      <Link className={styles.seriesCard} href={series.href} key={series.title}>
                        <span className={styles.cardLogoWrap}>
                          {(() => { const { Icon, color } = seriesLogo(series.href); return <Icon aria-hidden="true" className={styles.cardLogo} style={{ color }} /> })()}
                        </span>
                        <span className={styles.cardBody}>
                          <span className={styles.cardHeading}>
                            <strong>{series.title}</strong>
                            <small>{String(series.documentCount).padStart(2, '0')} DOCS</small>
                          </span>
                          <span className={styles.cardDescription}>{series.description}</span>
                        </span>
                        <IconChevronRight className={styles.cardArrow} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </section>
              )
            })}

            {resultTotal === 0 && (
              <div className={styles.emptyState}>
                <Typography as="h3" variant="heading2" weight="bold">일치하는 기록이 없습니다.</Typography>
                <Typography as="p" variant="body2" color="semantic.label.alternative">검색어와 선택한 분야를 모두 초기화할 수 있습니다.</Typography>
                <Button variant="outlined" color="assistive" onClick={() => { setQuery(''); setActiveGroup('all'); searchRef.current?.focus() }}>전체 기록 보기</Button>
              </div>
            )}
          </section>

          <section className={styles.closing} data-gsap="scroll-reveal" aria-labelledby="closing-title">
            <GridJunctions top />
            <div className={styles.closingCopy}>
              <span>ABOUT THIS WIKI</span>
              <h2 id="closing-title">기술과 경험의 기록</h2>
              <p>프로젝트를 구현하며 배운 개념과 해결한 문제들을 주제별로 정리합니다.</p>
            </div>
            <div className={styles.closingLinks}>
              <Link href={portfolioHref ?? firstDocHref}><span><small>PORTFOLIO</small>포트폴리오 제작기</span><IconArrowRight aria-hidden="true" /></Link>
              <Link href="#series" onClick={scrollToLibrary}><span><small>INDEX</small>위키 목차</span><IconArrowRight aria-hidden="true" /></Link>
            </div>
          </section>

          <footer className={styles.siteFooter}>
            <GridJunctions top />
            <div className={styles.footerIdentity}>
              <span><BrandLogo size={20} /> Zeno AI Docs</span>
              <p>개발 노트와 프로젝트 작업 기록</p>
            </div>
            <nav aria-label="관련 링크" className={styles.footerNav}>
              <a href="https://zeno1992k.tistory.com/" target="_blank" rel="noreferrer">Blog (새 창)</a>
              {portfolioHref && <Link href={portfolioHref}>Portfolio</Link>}
              <a href="https://github.com/zeno1992k" target="_blank" rel="noreferrer">GitHub (새 창)</a>
            </nav>
            <small className={styles.copyright}>© 2026 Zeno AI Docs</small>
            <div className={styles.studyTicker} aria-hidden="true">
              <div className={styles.tickerTrack} style={{ animationPlayState: playing ? 'running' : 'paused' }}>
                {[0, 1].map((set) => (
                  <div className={styles.tickerSet} key={set}>
                    {tickerLogos.map(({ label, Icon, color }, index) => (
                      <span key={`${set}-${index}`}>
                        <Icon style={{ color }} />
                        <b>{label}</b>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </footer>
        </div>
      </div>
    </MontageScope>
  )
}
