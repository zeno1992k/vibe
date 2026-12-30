'use client'

import { CacheProvider, createCache, ThemeProvider } from '@montage-ui/engine'
import { useTheme } from 'next-themes'
import { useEffect, type ReactNode } from 'react'

// Nextra의 head 스타일 앞에 서버에서 생성한 Emotion 태그를 옮기지 않는다.
const montageCache = createCache({ key: 'zeno-montage' })

export function MontageScope({ children }: { children: ReactNode }) {
  const { resolvedTheme } = useTheme()
  const montageTheme = resolvedTheme === 'dark' ? 'dark' : 'light'

  useEffect(() => {
    document.documentElement.dataset.theme = montageTheme
  }, [montageTheme])

  return (
    <CacheProvider value={montageCache}>
      <ThemeProvider theme={montageTheme}>
        {children}
      </ThemeProvider>
    </CacheProvider>
  )
}
