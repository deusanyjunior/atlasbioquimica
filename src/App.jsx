import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Atom, BookOpen, ChevronRight, Compass, FlaskConical, Menu, Search, X, Zap } from 'lucide-react'
import PathwayDiagram from './components/PathwayDiagram.jsx'
import { getPathway, pathways } from './data/pathways.js'
import { getTopic, topics } from './data/topics.js'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Sidebar({ open, onClose }) {
  return (
    <>
      <button className={`sidebar-scrim ${open ? 'is-open' : ''}`} onClick={onClose} aria-label="Fechar menu" />
      <aside className={`sidebar ${open ? 'is-open' : ''}`}>
        <div className="brand"><Link to="/" onClick={onClose}><span className="brand-mark"><Atom /></span><span>ATLAS<br /><b>BIOQUÍMICO</b></span></Link><button className="mobile-close" onClick={onClose}><X /></button></div>
        <nav>
          <p className="nav-label">Explorar</p>
          <NavLink to="/" end onClick={onClose}><Compass size={18} /> Visão geral</NavLink>
          <p className="nav-label">Mapas metabólicos</p>
          {pathways.map((item) => <NavLink key={item.slug} to={`/vias/${item.slug}`} onClick={onClose}><i style={{ background: item.color }} /> {item.shortTitle}</NavLink>)}
          <p className="nav-label">Caderno de estudos</p>
          {topics.map((item) => <NavLink key={item.slug} to={`/topicos/${item.slug}`} onClick={onClose}><span className="nav-number">{item.number}</span>{item.title}</NavLink>)}
        </nav>
        <div className="sidebar-foot"><span>7 mapas · 10 capítulos</span><small>Baseado no seu material de estudo</small></div>
      </aside>
    </>
  )
}

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  useEffect(() => {
    const handler = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((current) => !current)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])
  return (
    <div className="app-shell">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="main-column">
        <header className="topbar">
          <button className="menu-button" onClick={() => setMenuOpen(true)}><Menu /></button>
          <div className="topbar-context"><span>ATLAS DE ESTUDO</span><b>Bioquímica integrada</b></div>
          <button className="search-button" onClick={() => setSearchOpen(true)}><Search size={18} /><span>Buscar conteúdo</span><kbd>Ctrl K</kbd></button>
        </header>
        <main><Routes><Route path="/" element={<Home />} /><Route path="/vias/:slug" element={<PathwayPage />} /><Route path="/topicos/:slug" element={<TopicPage />} /><Route path="*" element={<NotFound />} /></Routes></main>
        <footer><Atom size={17} /><span>Atlas Bioquímico · feito para revisão ativa</span><span>Conteúdo educacional</span></footer>
      </div>
      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}

function SearchPalette({ open, onClose }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  useEffect(() => {
    const handler = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])
  if (!open) return null
  const normalized = query.toLocaleLowerCase('pt-BR')
  const results = [
    ...pathways.map((item) => ({ ...item, type: 'Mapa', href: `/vias/${item.slug}`, text: `${item.title} ${item.summary} ${item.nodes.map((node) => `${node.name} ${node.enzyme}`).join(' ')}` })),
    ...topics.map((item) => ({ ...item, type: 'Capítulo', href: `/topicos/${item.slug}`, text: `${item.title} ${item.intro} ${item.sections.map((section) => section.body).join(' ')}` })),
  ].filter((item) => !query || item.text.toLocaleLowerCase('pt-BR').includes(normalized)).slice(0, 8)
  const choose = (href) => { navigate(href); onClose() }
  return <div className="search-overlay" onMouseDown={onClose}><section className="search-panel" onMouseDown={(event) => event.stopPropagation()}><div className="search-input"><Search /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Busque enzimas, vias, moléculas…" /><button onClick={onClose}>ESC</button></div><div className="search-results">{results.map((item) => <button key={item.href} onClick={() => choose(item.href)}><span className="result-icon" style={{ '--result-color': item.color }}>{item.type === 'Mapa' ? <FlaskConical /> : <BookOpen />}</span><span><small>{item.type}</small><b>{item.title}</b></span><ChevronRight /></button>)}{results.length === 0 && <p className="empty-search">Nenhum resultado. Tente “insulina”, “NADPH” ou “glicogênio”.</p>}</div></section></div>
}

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-copy"><p className="kicker"><span /> APRENDA PELO FLUXO</p><h1>Bioquímica,<br /><em>conectada.</em></h1><p className="hero-lead">Visualize vias metabólicas, acompanhe cada reação e entenda como energia, hormônios e enzimas coordenam o metabolismo.</p><div className="hero-actions"><Link className="primary-button" to="/vias/ciclo-de-krebs">Abrir primeiro mapa <ArrowRight /></Link><Link className="text-button" to="/topicos/km-enzimologia">Começar pelo guia</Link></div></div>
        <div className="hero-orbit" aria-hidden="true"><div className="orbit orbit-1" /><div className="orbit orbit-2" /><div className="orbit orbit-3" /><div className="hero-core"><Atom /></div>{['ATP', 'NADH', 'Acetil-CoA', 'O₂'].map((label, index) => <span key={label} className={`molecule m-${index + 1}`}>{label}</span>)}</div>
      </section>
      <section className="stats-strip"><div><b>07</b><span>vias metabólicas<br />mapeadas</span></div><div><b>50+</b><span>reações e enzimas<br />explicadas</span></div><div><b>10</b><span>capítulos de<br />fundamentos</span></div><div><b>∞</b><span>zoom vetorial<br />sem perder nitidez</span></div></section>
      <section className="content-section"><header className="section-heading"><div><p className="kicker"><span /> MAPAS INTERATIVOS</p><h2>Siga cada carbono.<br />Entenda cada controle.</h2></div><p>Selecione uma via, navegue pelo SVG e clique em cada metabólito para ver reação, enzima, compartimento e regulação.</p></header><div className="pathway-grid">{pathways.map((pathway, index) => <PathwayCard key={pathway.slug} pathway={pathway} index={index} />)}</div></section>
      <section className="topics-section"><div className="topics-intro"><p className="kicker"><span /> CADERNO DE ESTUDOS</p><h2>Da estrutura<br />à regulação.</h2><p>Capítulos curtos e focados, organizados para revisão antes da prova.</p><Link className="text-button light" to="/topicos/km-enzimologia">Abrir o primeiro capítulo <ArrowRight /></Link></div><div className="topic-list">{topics.map((topic) => <Link key={topic.slug} to={`/topicos/${topic.slug}`}><span>{topic.number}</span><div><small>{topic.eyebrow}</small><b>{topic.title}</b></div><ArrowRight /></Link>)}</div></section>
    </div>
  )
}

function PathwayCard({ pathway, index }) {
  return <Link to={`/vias/${pathway.slug}`} className={`pathway-card card-${index + 1}`} style={{ '--accent': pathway.color }}><div className="card-top"><span>{pathway.number}</span><ArrowRight /></div><div className="mini-path" aria-hidden="true">{pathway.nodes.slice(0, 6).map((node, nodeIndex) => <i key={node.name} style={{ left: `${12 + (nodeIndex % 3) * 34}%`, top: `${18 + Math.floor(nodeIndex / 3) * 46}%` }} />)}<svg viewBox="0 0 100 55"><path d="M15 12 L49 12 L83 12 L83 43 L49 43 L15 43" /></svg></div><small>{pathway.location}</small><h3>{pathway.title}</h3><p>{pathway.summary}</p><div className="card-meta"><span>{pathway.nodes.length} etapas</span><span>SVG + zoom</span></div></Link>
}

function PathwayPage() {
  const { slug } = useParams()
  const pathway = getPathway(slug)
  if (!pathway) return <NotFound />
  const index = pathways.indexOf(pathway)
  const next = pathways[(index + 1) % pathways.length]
  return <article className="pathway-page" style={{ '--accent': pathway.color }}><div className="page-hero"><div><Link to="/" className="back-link"><ArrowLeft /> Todos os mapas</Link><p className="kicker"><span /> MAPA METABÓLICO {pathway.number}</p><h1>{pathway.title}</h1><p>{pathway.subtitle}</p></div><div className="hero-facts"><div><span>LOCALIZAÇÃO</span><b>{pathway.location}</b></div><div><span>BALANÇO / CUSTO</span><b>{pathway.yield}</b></div></div></div><section className="map-section"><PathwayDiagram key={pathway.slug} pathway={pathway} /></section><section className="pathway-notes"><div className="note-lead"><span><Zap /></span><div><small>VISÃO GERAL</small><h2>{pathway.summary}</h2></div></div><div className="note-grid"><div><small>CONTROLE-CHAVE</small><p>{pathway.keyControl}</p></div><div><small>{pathway.preparation ? 'ENTRADA / PREPARAÇÃO' : 'LEMBRE-SE'}</small><p>{pathway.preparation || pathway.yield}</p></div></div></section><section className="step-table"><div className="section-heading compact"><div><p className="kicker"><span /> PASSO A PASSO</p><h2>Reações do mapa</h2></div></div>{pathway.nodes.map((node, nodeIndex) => <div className="step-row" key={node.name}><span>{String(nodeIndex + 1).padStart(2, '0')}</span><div><h3>{node.name}</h3><small>{node.formula} {node.compartment && `· ${node.compartment}`}</small></div><div><small>ENZIMA</small><p>{node.enzyme}</p></div><div><small>REAÇÃO</small><p>{node.reaction}</p></div><div><small>REGULAÇÃO</small><p>{node.regulation}</p></div></div>)}</section><Link to={`/vias/${next.slug}`} className="next-chapter"><span><small>PRÓXIMO MAPA</small><b>{next.title}</b></span><ArrowRight /></Link></article>
}

function TopicPage() {
  const { slug } = useParams()
  const topic = getTopic(slug)
  if (!topic) return <NotFound />
  const index = topics.indexOf(topic)
  const next = topics[(index + 1) % topics.length]
  return <article className="topic-page" style={{ '--accent': topic.color }}><header className="topic-hero"><Link to="/" className="back-link"><ArrowLeft /> Visão geral</Link><div className="topic-number">{topic.number}</div><p className="kicker"><span /> {topic.eyebrow}</p><h1>{topic.title}</h1><p>{topic.intro}</p></header><section className="takeaway-box"><small>O QUE VOCÊ PRECISA LEMBRAR</small><ul>{topic.takeaways.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul></section>{topic.formula && <div className="formula-card"><small>EQUAÇÃO-CHAVE</small><strong>{topic.formula}</strong></div>}{topic.flow && <div className="flow-strip">{topic.flow.map((item, itemIndex) => <div key={`${item}-${itemIndex}`}><span>{item}</span>{itemIndex < topic.flow.length - 1 && <ArrowRight />}</div>)}</div>}<section className="lesson-sections">{topic.sections.map((section, sectionIndex) => <div className="lesson" key={section.title}><span>{String(sectionIndex + 1).padStart(2, '0')}</span><div><h2>{section.title}</h2><p>{section.body}</p></div></div>)}</section>{topic.compare && <Comparison topic={topic} />}<aside className="study-prompt"><Atom /><div><small>REVISÃO ATIVA</small><b>Explique este tema sem consultar a página.</b><p>Depois, volte e identifique o ponto que faltou. Recuperar a informação fortalece mais a memória do que apenas reler.</p></div></aside><Link to={`/topicos/${next.slug}`} className="next-chapter"><span><small>PRÓXIMO CAPÍTULO</small><b>{next.title}</b></span><ArrowRight /></Link></article>
}

function Comparison({ topic }) {
  return <section className="comparison"><p className="kicker"><span /> COMPARAÇÃO RÁPIDA</p><div className="comparison-table"><div className="comparison-head"><span>Característica</span><b>{topic.compareLabels[0]}</b><b>{topic.compareLabels[1]}</b></div>{topic.compare.map((row) => <div className="comparison-row" key={row.label}><span>{row.label}</span><p>{row.left}</p><p>{row.right}</p></div>)}</div></section>
}

function NotFound() { return <div className="not-found"><Atom /><p className="kicker"><span /> ERRO 404</p><h1>Essa molécula escapou.</h1><p>A página não existe ou mudou de compartimento.</p><Link className="primary-button" to="/">Voltar ao atlas</Link></div> }

export default function App() { return <><ScrollToTop /><Layout /></> }
