import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { sections, email, Item } from './data'
import './styles.css'
import { url, Lab, Magazine, Phone, Screening, Board, Gallery, Desk, About, Studio } from './views'

function Lightbox({ items, i, set }: { items: Item[]; i: number; set: (i: number | null) => void }) {
  const ref = useRef<HTMLDialogElement>(null); const [zoom, setZoom] = useState(1)
  useEffect(() => { ref.current?.showModal() }, []); useEffect(() => setZoom(1), [i])
  const go = (d: number) => set((i + d + items.length) % items.length)
  return <dialog ref={ref} onClose={() => set(null)} onKeyDown={e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }}>
    <div className="bar"><button onClick={() => go(-1)}>Previous</button><button onClick={() => go(1)}>Next</button>
      <label>Zoom <input type="range" min="1" max="3" step=".25" value={zoom} onChange={e => setZoom(+e.target.value)} /></label>
      <button onClick={() => set(null)}>Close</button></div>
    <div className="pan"><img src={url(items[i].src)} alt={items[i].title} style={{ height: `${zoom * 70}vh` }} /></div>
    <p>{items[i].title}</p></dialog>
}
function App() {
  const [hash, setHash] = useState(location.hash); const [open, setOpen] = useState<number | null>(null)
  useEffect(() => { const f = () => { setHash(location.hash); setOpen(null); scrollTo(0, 0) }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  const s = sections.find(x => '#/' + x.id === hash)
  useEffect(() => { document.body.dataset.page = s?.id ?? (hash === '#/about' ? 'about' : 'home') }, [hash])
  return <><nav><a href="#/">Khushi Bhavsar</a>{sections.map(x => <a key={x.id} href={'#/' + x.id} aria-current={x === s ? 'page' : undefined}>{x.name}</a>)}<a href="#/about">About and contact</a></nav>
    <main key={hash}>{s ? <><h1>{s.room}</h1><p className="lead">{s.text} <b>{s.tool}</b></p>
      {s.id === 'video' ? <Screening items={s.items} /> : s.id === 'mockups' ? <Lab items={s.items} /> : (() => { const V = { graphics: Magazine, content: Phone, digital: Board, traditional: Gallery, branding: Desk }[s.id]!; return <V items={s.items} open={setOpen} /> })()}
      {s.id === 'digital' && <a href="https://www.instagram.com/madeby._.kb/">Visit @madeby._.kb on Instagram</a>}
      {open !== null && <Lightbox items={s.items} i={open} set={setOpen} />}</>
    : hash === '#/about' ? <About /> : <Studio />}</main></>
}
createRoot(document.getElementById('root')!).render(<App />)
