import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

const redirects = JSON.parse(readFileSync(new URL('./previous-docs.json', import.meta.url), 'utf8'))
const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
const filename = route => 'out/' + route + (base ? '/index.html' : '.html')

// 검색 색인을 만든 뒤에만 이전 주소를 복원한다.
for (const [old, target] of Object.entries(redirects)) {
  const [route, section] = target.split('#')
  const html = readFileSync(filename(route), 'utf8')
  if (!html.includes('id="' + section + '"')) throw new Error('목차 확인 필요 ' + target)
  const url = base + '/' + route + (base ? '/' : '')
  const href = url + '#' + encodeURIComponent(section)
  const file = filename(old)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, `<!doctype html>
<html lang="ko"><meta charset="utf-8"><meta name="robots" content="noindex">
<title>문서 이동</title><link rel="canonical" href="${url}">
<script>location.replace("${url}" + location.search + "#${encodeURIComponent(section)}")</script>
<meta http-equiv="refresh" content="0;url=${href}">
<a href="${href}">통합 문서에서 해당 부분 읽기</a></html>`)
}
