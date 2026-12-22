import { useMDXComponents as getThemeComponents } from 'nextra-theme-docs'
import {
  Banner,
  Bleed,
  Button,
  Callout,
  Cards,
  Collapse,
  FileTree,
  ImageZoom,
  Playground,
  Popup,
  Search,
  Select,
  Steps,
  Table,
} from 'nextra/components'
import { AbcScore } from './app/components/abc-score'
import { CodePlayground } from './app/components/code-playground'
import { ConceptFlow } from './app/components/concept-flow'
import { DataBarChart } from './app/components/data-bar-chart'
import { DocsBreadcrumb } from './app/components/docs-breadcrumb'
import { DocsTab, DocsTabs } from './app/components/docs-tabs'
import { HomeLanding } from './app/components/home-landing'
import { OneDriveVideo } from './app/components/one-drive-video'
import { StepTrace } from './app/components/step-trace'
import { Quiz } from './app/components/quiz'
import { ReadStatusButton } from './app/components/read-status'
import { SetDiagram } from './app/components/set-diagram'

function ConsoleGuide() {
  return (
    <details className="console-guide">
      <summary>콘솔 실행이 처음이라면</summary>
      <ol>
        <li>콘솔은 JavaScript로 쓴 명령을 시험하는 창입니다. Chrome에서 이 문서를 열고 Windows는 <kbd>Ctrl + Shift + J</kbd>, Mac은 <kbd>⌘ + Option + J</kbd>를 누릅니다.</li>
        <li>Console 탭의 입력칸에서 <code>console.log(2 + 1)</code>을 직접 입력하고 Enter를 누릅니다. 괄호 안의 계산 결과인 3이 표시됩니다.</li>
        <li>여러 줄은 Shift + Enter로 줄을 바꾸고 마지막 줄에서 Enter를 누릅니다. 출력 예시까지 입력하지 않습니다. 모르는 코드를 붙여 넣거나 브라우저의 경고를 해제하지 마세요.</li>
        <li>이름을 이미 선언했다는 오류가 나면 새로고침하고 해당 실습의 전체 코드부터 실행합니다. 파일로 나눈 예제는 본문의 파일 실행 순서를 따릅니다.</li>
      </ol>
    </details>
  )
}

const themeComponents = getThemeComponents()
const ThemeWrapper = themeComponents.wrapper
const Tabs = Object.assign((props: Parameters<typeof DocsTabs>[0]) => {
  return <DocsTabs {...props} />
}, {
  Tab: DocsTab,
})

export function useMDXComponents(components = {}) {
  return {
    ...themeComponents,
    AbcScore,
    Banner,
    Bleed,
    Button,
    Callout,
    Cards,
    CodePlayground,
    Collapse,
    ConceptFlow,
    ConsoleGuide,
    DataBarChart,
    FileTree,
    HomeLanding,
    OneDriveVideo,
    ImageZoom,
    Playground,
    Popup,
    Quiz,
    Search,
    Select,
    SetDiagram,
    Steps,
    StepTrace,
    Table,
    Tabs,
    'Tabs.Tab': Tabs.Tab,
    wrapper: (props: Parameters<typeof ThemeWrapper>[0]) => (
      <ThemeWrapper {...props}>
        <DocsBreadcrumb />
        {props.children}
        <ReadStatusButton />
      </ThemeWrapper>
    ),
    ...components,
  }
}
