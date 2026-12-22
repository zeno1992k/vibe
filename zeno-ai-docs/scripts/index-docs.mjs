import { close, createIndex } from 'pagefind'
import meta from '../content/_meta.js'

// 본문만 제외하면 경로와 페이지 제목이 검색되므로 공개 분야의 파일만 색인한다.
const categories = Object.keys(meta).filter(key =>
  meta[key].type === 'page' && meta[key].display !== 'hidden'
)

try {
  const { index, errors } = await createIndex()
  if (!index || errors.length) throw new Error(errors.join('\n') || 'Pagefind 초기화 실패')
  let total = 0
  for (const category of categories) {
    const result = await index.addDirectory({ path: 'out', glob: category + '/**/*.html' })
    if (result.errors.length) throw new Error(result.errors.join('\n'))
    total += result.page_count
  }
  const output = await index.writeFiles({ outputPath: 'out/_pagefind' })
  if (output.errors.length) throw new Error(output.errors.join('\n'))
  console.log('Pagefind 색인 문서 수', total)
} finally {
  await close()
}
