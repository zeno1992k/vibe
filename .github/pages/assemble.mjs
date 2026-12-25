import { cpSync, existsSync, globSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

// 저장소 루트에서 실행한다. 공개할 프로젝트의 빌드 결과만 모은다.
const projects = { 'zeno-ai-docs': 'zeno-ai-docs/out' }
const site = '_site'
mkdirSync(site)
cpSync('.github/pages/index.html', join(site, 'index.html'))
for (const [slug, output] of Object.entries(projects)) {
  if (!existsSync(join(output, 'index.html'))) throw new Error('Missing build: ' + slug)
  cpSync(output, join(site, slug), { recursive: true })
}

// 위키가 /vibe/ 바로 아래에 있던 시기의 문서 링크를 보존한다.
for (const file of globSync('{me,clones,toy,programming,ai,infra,software}/**/index.html', { cwd: projects['zeno-ai-docs'] })) {
  const route = dirname(file).replaceAll('\\', '/') + '/'
  const target = '/vibe/zeno-ai-docs/' + route.split('/').map(encodeURIComponent).join('/')
  mkdirSync(join(site, route), { recursive: true })
  writeFileSync(join(site, file), `<!doctype html><html lang="ko"><meta charset="utf-8">
<title>문서 이동</title><link rel="canonical" href="${target}">
<script>location.replace("${target}" + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0;url=${target}"><a href="${target}">문서로 이동</a></html>`)
}
