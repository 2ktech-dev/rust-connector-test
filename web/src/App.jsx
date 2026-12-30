import { useState } from 'react'

const features = [
  { icon: '⚡', title: 'Vite', description: '빠른 개발 서버와 가벼운 프로덕션 빌드' },
  { icon: '⚛', title: 'React', description: '컴포넌트 기반의 인터랙티브 UI' },
  { icon: '✓', title: 'GitHub Actions', description: '코드 변경부터 빌드와 Pages 배포까지 자동화' },
]

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="page">
      <header className="nav"><span className="brand">2K<span>Tech</span></span><span className="badge">CI/CD Demo</span></header>
      <section className="hero">
        <p className="eyebrow">VITE + REACT + GITHUB PAGES</p>
        <h1>대화에서 코드로,<br /><span>커밋에서 배포까지.</span></h1>
        <p className="intro">Microsoft Copilot과 GitHub 커넥터로 수정한 샘플 페이지입니다. 이 문구가 보인다면 변경된 React 코드가 GitHub Actions를 거쳐 Pages에 반영된 것입니다.</p>
        <button type="button" onClick={() => setCount((value) => value + 1)}>배포 후 클릭 테스트 · {count}</button>
      </section>
      <section className="cards" aria-label="기술 스택">
        {features.map((feature) => <article className="card" key={feature.title}><div className="icon">{feature.icon}</div><h2>{feature.title}</h2><p>{feature.description}</p></article>)}
      </section>
      <footer>© 2KTech · Copilot to GitHub Pages Demo</footer>
    </main>
  )
}
