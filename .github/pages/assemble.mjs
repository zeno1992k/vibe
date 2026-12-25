import { cpSync, existsSync, globSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

// 저장소 루트에서 실행한다. 공개할 프로젝트의 빌드 결과만 모은다.
const projects = { 'zeno-ai-docs': 'zeno-ai-docs/out' }
const site = '_site'
mkdirSync(site)

// GitHub가 README를 렌더링한 결과를 그대로 첫 페이지에 넣는다.
const response = await fetch('https://api.github.com/markdown', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'User-Agent': 'vibe-pages',
    ...(process.env.GITHUB_TOKEN && { Authorization: 'Bearer ' + process.env.GITHUB_TOKEN }),
  },
  body: JSON.stringify({ text: readFileSync('README.md', 'utf8'), mode: 'gfm' }),
})
if (!response.ok) throw new Error('README rendering failed: ' + response.status)
writeFileSync(join(site, 'index.html'), `<!doctype html>
<html lang="ko">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>vibe · README</title>
<style>
body { max-width: 960px; margin: 32px auto; padding: 0 24px; font: 16px/1.6 system-ui,sans-serif; color: #1f2328; overflow-wrap: anywhere }
h1,h2 { padding-bottom: .3em; border-bottom: 1px solid #d1d9e0 }
a { color: #0969da }
img { max-width: 100% }
pre { overflow: auto }
</style>
<body>${await response.text()}</body>
</html>`)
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
