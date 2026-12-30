import meta from '../../content/_meta.js'

// 헤더와 홈에서 숨긴 분야는 사이트맵과 검색 엔진에서도 제외한다.
const categories = new Set(
  Object.entries(meta)
    .filter(([name, entry]) => name !== 'index' && !('display' in entry && entry.display === 'hidden'))
    .map(([name]) => name),
)

export function isVisibleDocumentRoute(route: string): boolean {
  return route === '/' || categories.has(route.split('/')[1])
}
