'use client'

import { useState } from 'react'

type Step = [label: string, value: string, reason: string]

export function StepTrace({ title, steps }: { title: string; steps: Step[] }) {
  const [current, setCurrent] = useState(0)
  const active = steps[current] ?? steps[0]
  if (!active) return null

  return (
    <figure className="step-trace" aria-label={title}>
      <figcaption>{title}</figcaption>
      <p>단계를 선택하면 값이 달라지는 이유를 볼 수 있어요.</p>
      <ol>
        {steps.map(([label, value], i) => (
          <li key={label}>
            <button type="button" aria-pressed={i === current} onClick={() => setCurrent(i)}>
              <span>{i + 1}. {label}</span>
              <code>{value}</code>
            </button>
          </li>
        ))}
      </ol>
      <div aria-live="polite" aria-atomic="true">
        <strong>{active[0]}</strong> {active[2]}
      </div>
    </figure>
  )
}
