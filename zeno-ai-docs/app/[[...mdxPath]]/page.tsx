import { generateStaticParamsFor, importPage } from 'nextra/pages'
import { useMDXComponents as getMDXComponents } from '@/mdx-components'
import { isVisibleDocumentRoute } from '../lib/document-visibility'

const getNextraStaticParams = generateStaticParamsFor('mdxPath')

export async function generateStaticParams() {
  const params = await getNextraStaticParams()

  return params.map((param) => {
    if (!Array.isArray(param.mdxPath)) return param

    // Nextra represents content/index.mdx as ['']; Next static export expects [].
    if (param.mdxPath.length === 1 && param.mdxPath[0] === '') {
      return { ...param, mdxPath: [] }
    }

    // Nextra returns decoded content paths. Next encodes them when exporting
    // static files, so encoding here would turn Korean paths into %25EC... .
    return param
  })
}

export async function generateMetadata(props: PageProps<'/[[...mdxPath]]'>) {
  const params = await props.params
  const { metadata } = await importPage(params.mdxPath)
  const route = '/' + (params.mdxPath ?? []).join('/')
  return isVisibleDocumentRoute(route)
    ? metadata
    : { ...metadata, robots: { index: false, follow: false } }
}

const Wrapper = getMDXComponents().wrapper

export default async function Page(props: PageProps<'/[[...mdxPath]]'>) {
  const params = await props.params
  const { default: MDXContent, toc, metadata, sourceCode } = await importPage(
    params.mdxPath,
  )

  return (
    <Wrapper
      toc={['me', 'clones', 'toy'].includes(params.mdxPath?.[0] ?? '')
        ? toc.filter(entry => entry.depth === 2)
        : toc}
      metadata={metadata}
      sourceCode={sourceCode}
    >
      {params.mdxPath?.length && typeof metadata.title === 'string' ? (
        <div className="wiki-prose" data-topic={params.mdxPath[0]}>
          <h1 className="docs-page-title">{metadata.title}</h1>
          <MDXContent {...props} params={params} />
        </div>
      ) : (
        <MDXContent {...props} params={params} />
      )}
    </Wrapper>
  )
}
