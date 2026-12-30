import { useState } from 'react'

const features = [
  { icon: '⚡', title: 'Vite', description: '빠른 개발 서버와 가벼운 프로덕션 빌드' },
  { icon: '⚛', title: 'React', description: '컴포넌트 기반의 인터랙티브 UI' },
  { icon: '✓', title: 'GitHub Actions', description: 'Push와 PR마다 자동 빌드 검사' },
]

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="page">
      <header className="nav"><span className="brand">2K<span>Tech</span></span><span className="badge">Connector Demo</span></header>
      <section className="hero">
        <p className="eyebrow">VITE + REACT + GITHUB ACTIONS</p>
        <h1>작은 테스트에서<br /><span>자동화된 개발 흐름까지.</span></h1>
        <p className="intro">2ktech-dev 조직 저장소에 연결된 React 샘플 페이지입니다. 기존 Rust 예제는 그대로 유지됩니다.</p>
        <button type="button" onClick={() => setCount((value) => value + 1)}>클릭 테스트 · {count}</button>
      </section>
      <section className="cards" aria-label="기술 스택">
        {features.map((feature) => <article className="card" key={feature.title}><div className="icon">{feature.icon}</div><h2>{feature.title}</h2><p>{feature.description}</p></article>)}
      </section>
      <footer>© 2KTech · GitHub Connector Test</footer>
    </main>
  )
}
