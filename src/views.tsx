import { useEffect, useRef, useState, CSSProperties as CSS, PointerEvent as PE } from 'react'
import { sections, email, Item } from './data'
export const url = (s: string) => import.meta.env.BASE_URL + 'assets/' + s
const Img = ({ item }: { item: Item }) => <img src={url(item.src)} alt={item.title} draggable={false} />
type P = { items: Item[]; open: (i: number) => void }
const by = (id: string) => sections.find(s => s.id === id)!.items
const colours = ['#e8dcc0', '#f6f3ec', '#b7cdec', '#e9a9b8', '#33363d']
export const products = ['Tote bag', 'Ceramic mug', 'Cap']

export function Product({ name, art, colour }: { name: string; art: Item; colour: string }) {
  const u = (name + art.src + colour).replace(/\W/g, ''), href = url(art.src), dark = colour === '#33363d'
  const tote = 'M92 168Q200 180 308 166Q322 270 338 372Q270 388 200 376Q120 390 62 374Q80 270 92 168Z'
  const mug = 'M96 112V326Q100 366 195 368Q290 366 294 326V112Z'
  const cap = 'M72 258C68 150 128 92 204 92S338 152 332 254Q204 222 72 258Z'
  const brim = 'M72 258Q204 222 332 254Q392 292 360 310Q250 270 112 318Q54 312 72 258Z'
  const body = name === 'Tote bag' ? tote : name === 'Cap' ? cap : mug
  const blend = { mixBlendMode: dark ? 'normal' : 'multiply' } as CSS
  return <svg viewBox="0 0 400 420" role="img" aria-label={`${art.title} on ${name}`}>
    <defs>
      <linearGradient id={u + 's'}><stop offset="0" stopOpacity=".38" /><stop offset=".22" stopOpacity=".03" /><stop offset=".38" stopColor="#fff" stopOpacity=".28" /><stop offset=".62" stopOpacity="0" /><stop offset="1" stopOpacity=".42" /></linearGradient>
      <filter id={u + 'w'} x="0" y="0" width="100%" height="100%"><feTurbulence baseFrequency={name === 'Ceramic mug' ? '.01' : '.55 .75'} numOctaves="3" /><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .9 0 0 0 -.3" /><feComposite in2="SourceGraphic" operator="in" /></filter>
      <filter id={u + 'b'}><feGaussianBlur stdDeviation="7" /></filter>
      <clipPath id={u + 'c'}><path d={body} /></clipPath>
    </defs>
    <ellipse cx="205" cy="380" rx="150" ry="14" opacity=".3" filter={`url(#${u}b)`} />
    {name === 'Tote bag' && <g fill="none" strokeLinecap="round">{[0, 1].map(k => <g key={k} transform={`translate(${k * 14} ${k * 7})`} opacity={k ? 1 : .7}><path d="M132 176C126 20 260 20 258 174" stroke={colour} strokeWidth="17" /><path d="M132 176C126 20 260 20 258 174" stroke="#0005" strokeDasharray="3 4" /></g>)}</g>}
    {name === 'Ceramic mug' && <path d="M290 160C372 146 374 292 288 300" fill="none" stroke={colour} strokeWidth="27" style={{ filter: 'drop-shadow(3px 5px 3px #0004)' }} />}
    <path d={body} fill={colour} />
    <g clipPath={`url(#${u}c)`}>
      {name === 'Ceramic mug' ? <g style={blend}>{Array.from({ length: 40 }, (_, k) => {
        const a = -1.1 + k * .055, x = 195 + 99 * Math.sin(a)
        return <svg key={k} x={x} y={165 + 20 * Math.cos(a)} width={99 * .055 * Math.cos(a) + .7} height="150" viewBox={`${k * 4} 0 4 160`} preserveAspectRatio="none"><image href={href} width="160" height="160" preserveAspectRatio="xMidYMid slice" /></svg>
      })}</g> : <image href={href} x={name === 'Cap' ? 160 : 128} y={name === 'Cap' ? 128 : 208} width={name === 'Cap' ? 88 : 144} height={name === 'Cap' ? 88 : 144} preserveAspectRatio="xMidYMid slice" style={blend} />}
      <rect width="400" height="420" fill={`url(#${u}s)`} />
      <rect width="400" height="420" filter={`url(#${u}w)`} opacity={name === 'Ceramic mug' ? .08 : .4} />
      {name === 'Tote bag' && <g fill="none" filter={`url(#${u}b)`}><path d="M118 180Q140 260 92 368M284 180Q262 290 312 372M140 372Q200 340 250 372" stroke="#000" strokeOpacity=".2" strokeWidth="13" /><path d="M132 180Q158 270 110 372" stroke="#fff" strokeOpacity=".4" strokeWidth="9" /></g>}
    </g>
    {name === 'Tote bag' && <path d="M93 184Q200 196 307 182" fill="none" stroke="#0005" strokeDasharray="4 3" />}
    {name === 'Ceramic mug' && <><ellipse cx="195" cy="112" rx="99" ry="20" fill={colour} /><ellipse cx="195" cy="113" rx="88" ry="15" fill="#000" opacity=".3" /><ellipse cx="195" cy="112" rx="99" ry="20" fill="none" stroke="#fff" strokeWidth="3" /><path d="M130 140V335" stroke="#fff" strokeWidth="9" opacity=".45" filter={`url(#${u}b)`} /></>}
    {name === 'Cap' && <><g fill="none" stroke="#0005"><path d="M204 94Q138 130 130 242M204 94Q274 130 280 236" /><path d="M204 94Q142 134 136 240M204 94Q270 134 274 234" strokeDasharray="3 3" /></g><ellipse cx="204" cy="93" rx="12" ry="7" fill={colour} stroke="#0004" />
      <circle cx="108" cy="180" r="4" opacity=".4" /><circle cx="302" cy="176" r="4" opacity=".4" /><path d={brim} fill={colour} style={{ filter: 'drop-shadow(0 8px 5px #0006)' }} /><path d={brim} fill={`url(#${u}s)`} /><path d="M82 272Q204 236 350 284M92 288Q214 250 356 298" fill="none" stroke="#0004" strokeDasharray="4 3" /></>}
  </svg>
}

export function Lab({ items }: { items: Item[] }) {
  const start = { name: 'Tote bag', a: 8, c: colours[0] }
  const [v, set] = useState(start), [pin, setPin] = useState<typeof start | null>(null), [zoom, setZoom] = useState(false)
  return <><div className="lab">
    <div className="bench">{[v, pin].map((q, k) => q && <div key={k} className={zoom ? 'zoom' : ''}><Product name={q.name} art={items[q.a]} colour={q.c} /></div>)}</div>
    <aside><h3>Product</h3><div className="bar">{products.map(n => <button key={n} aria-pressed={n === v.name} onClick={() => set({ ...v, name: n })}>{n}</button>)}</div>
      <h3>Colour</h3><div className="bar">{colours.map((c, k) => <button key={c} className="dot" style={{ background: c }} aria-label={['Natural', 'White', 'Blue', 'Pink', 'Charcoal'][k]} aria-pressed={c === v.c} onClick={() => set({ ...v, c })} />)}</div>
      <h3>Artwork</h3><div className="picks">{items.map((it, a) => <button key={it.src} aria-pressed={a === v.a} onClick={() => set({ ...v, a })}><Img item={it} /></button>)}</div>
      <div className="bar"><button onClick={() => setPin(pin ? null : v)}>{pin ? 'Stop comparing' : 'Compare'}</button><button aria-pressed={zoom} onClick={() => setZoom(!zoom)}>Zoom</button><button onClick={() => { set(start); setPin(null); setZoom(false) }}>Reset</button></div></aside></div>
    <h2>My original Canva mockup</h2><img className="orig" src={url('merchandise/original-mockup.jpg')} alt="Tote bag, mug and summer hat mockups" /></>
}

export function Magazine({ items, open }: P) {
  const [s, setS] = useState(0), [turn, setTurn] = useState(0), down = useRef(0)
  const max = Math.ceil(items.length / 2)
  const go = (d: number) => { setTurn(d); setS((s + d + max) % max) }
  const page = (n: number) => items[n] ? <button className="art" onClick={() => open(n)}><Img item={items[n]} /></button> : <div className="note"><h3>Girl Genius</h3><p>Illustrations made in Adobe Illustrator, turning STEAM concepts into a cohesive visual language.</p></div>
  return <div className="spreadwrap"><div className="spread" onPointerDown={e => down.current = e.clientX} onPointerUp={e => { const d = e.clientX - down.current; if (Math.abs(d) > 40) go(d < 0 ? 1 : -1) }}>
      <div className="pg l">{page(s * 2)}</div><div className="pg r">{page(s * 2 + 1)}</div>
      {turn !== 0 && <div key={s} className={'flip ' + (turn > 0 ? 'fwd' : 'back')} onAnimationEnd={() => setTurn(0)} />}
      <button className="corner" aria-label="Turn page" onClick={() => go(1)} /></div>
    <div className="bar"><button onClick={() => go(-1)}>Previous spread</button><button onClick={() => go(1)}>Next spread</button>{items.map((it, n) => <button key={it.src} className="mini" aria-label={'Go to ' + it.title} aria-pressed={Math.floor(n / 2) === s} onClick={() => go(Math.floor(n / 2) - s)}><Img item={it} /></button>)}</div></div>
}

export function Phone({ items, open }: P) {
  const [i, setI] = useState(0), feed = useRef<HTMLDivElement>(null)
  const show = (n: number) => { setI(n); const f = feed.current!; f.scrollTo({ top: (f.children[n] as HTMLElement).offsetTop - f.offsetTop, behavior: 'smooth' }) }
  return <div className="social"><div className="device"><b>Marketyze</b><div className="feed" ref={feed}>{items.map((it, n) => <figure key={it.src}><button className="art" onClick={() => open(n)}><Img item={it} /></button><figcaption>{it.title}</figcaption></figure>)}</div></div>
    <div className="posts">{items.map((it, n) => <button key={it.src} aria-pressed={n === i} onClick={() => show(n)}><Img item={it} /><span>{it.title}</span></button>)}</div></div>
}

export function Screening({ items }: { items: Item[] }) {
  const [i, setI] = useState(0), v = items[i]
  return <><div className="cinema"><div className="monitor">{v.video ? <video key={v.video} controls poster={url(v.src)} src={url(v.video)} /> : <Img item={v} />}</div>
    <aside><h2>{v.title}</h2><p>{v.video ? 'Use the player controls for sound and fullscreen.' : 'Still image. Playback is unavailable until the video is added.'}</p>{v.link && <a href={v.link}>Watch video</a>}<strong>1K+</strong><p>views surpassed by my edited content</p>{i === 0 && <p>This post shows 1,179 views.</p>}</aside></div>
    <div className="strip">{items.map((it, n) => <button key={it.src} aria-pressed={n === i} onClick={() => setI(n)}><Img item={it} /></button>)}</div></>
}

export function Board({ items, open }: P) {
  const home = () => items.map((_, n) => ({ x: (n % 5) * 19.5 + (n > 4 ? 3 : 0), y: (n > 4 ? 390 : 10) + [20, 70, 0, 55, 30][n % 5], z: n }))
  const [pos, set] = useState(home), [flat, setFlat] = useState(innerWidth < 700)
  const top = useRef(20), drag = useRef({ x: 0, y: 0, moved: false }), board = useRef<HTMLDivElement>(null)
  const move = (n: number, dx: number, dy: number) => set(p => p.map((q, k) => k === n ? { x: Math.max(0, Math.min(82, q.x + dx / board.current!.clientWidth * 100)), y: Math.max(0, Math.min(620, q.y + dy)), z: ++top.current } : q))
  return <><div className="bar"><button onClick={() => setFlat(!flat)}>{flat ? 'Moodboard view' : 'Gallery view'}</button>{!flat && <button onClick={() => set(home())}>Reset arrangement</button>}</div>
    {flat ? <div className="tiles">{items.map((it, n) => <button key={it.src} className="art" onClick={() => open(n)}><Img item={it} /></button>)}</div> :
      <div className="cork" ref={board}>{items.map((it, n) => <button key={it.src} className="pin" aria-label={it.title + '. Enter to view, arrow keys to move'} style={{ left: pos[n].x + '%', top: pos[n].y, zIndex: pos[n].z, rotate: [-5, 3, -2, 6, -3][n % 5] + 'deg', width: n % 3 ? '16%' : '18%' }}
        onPointerDown={(e: PE<HTMLButtonElement>) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX, y: e.clientY, moved: false }; move(n, 0, 0) }}
        onPointerMove={e => { if (!e.currentTarget.hasPointerCapture(e.pointerId)) return; const d = drag.current, dx = e.clientX - d.x, dy = e.clientY - d.y; if (!d.moved && Math.hypot(dx, dy) < 5) return; move(n, dx, dy); drag.current = { x: e.clientX, y: e.clientY, moved: true } }}
        onClick={e => { if (e.detail === 0 || !drag.current.moved) open(n) }}
        onKeyDown={e => { const k = ({ ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] } as Record<string, number[]>)[e.key]; if (k) { e.preventDefault(); move(n, k[0], k[1]) } }}><Img item={it} /></button>)}</div>}</>
}

export function Gallery({ items, open }: P) {
  const hall = useRef<HTMLDivElement>(null), walk = (d: number) => hall.current!.scrollBy({ left: d * hall.current!.clientWidth * .6, behavior: 'smooth' })
  return <><div className="hall" ref={hall}>{items.map((it, n) => <figure key={it.src}><button className="frame" onClick={() => open(n)}><Img item={it} /></button><figcaption>{it.title}</figcaption></figure>)}</div>
    <div className="bar"><button onClick={() => walk(-1)}>Walk left</button><button onClick={() => walk(1)}>Walk right</button></div></>
}

export function Desk({ items, open }: P) {
  const b = (n: number, c: string) => <button className={'art ' + c} onClick={() => open(n)}><Img item={items[n]} /></button>
  return <div className="desk"><section className="logos"><h2>Skills Ontario logo concepts</h2><p>Two concepts, made in Canva.</p><div>{b(0, '')}{b(1, '')}</div></section>
    <section><div className="cover">{b(2, '')}</div><h2>WIRED-inspired cover</h2><p>A magazine cover exploring the connection between music and learning.</p></section></div>
}

export function About() {
  const [photo, setPhoto] = useState(true), art = by('digital')
  return <div className="about"><div className="collage">{photo ? <img className="me" src={url('illustrations/photo.jpg')} alt="Khushi Bhavsar" onError={() => setPhoto(false)} /> : <div className="me">Photo goes here</div>}<Img item={art[8]} /><Img item={by('traditional')[0]} /></div>
    <div><h1>about me</h1><p className="lead">I’m a first-year Computer Engineering student at Queen’s University with experience in content creation and all expressions of visual arts. My interests include software development, creative technology and design.</p>
      <div className="tools">{['Procreate', 'Figma', 'Canva', 'Adobe Illustrator', 'Adobe Premiere Pro'].map(t => <span key={t}>{t}</span>)}</div>
      <h2><a href={'mailto:' + email}>{email}</a></h2><p><a href="https://www.instagram.com/madeby._.kb/">Instagram</a> and <a href="https://khushibhavsar.github.io/">engineering portfolio</a></p></div></div>
}

export function Studio() {
  const [logo, cover] = [by('branding')[1], by('branding')[2]]
  const obj = (id: string, label: string, child: React.ReactNode) => <a className={'thing t-' + id} href={'#/' + id}><div>{child}</div><span>{label}</span></a>
  useEffect(() => { const f = (e: globalThis.PointerEvent) => { const s = document.documentElement.style; s.setProperty('--mx', String(e.clientX / innerWidth - .5)); s.setProperty('--my', String(e.clientY / innerHeight - .5)) }; addEventListener('pointermove', f); return () => removeEventListener('pointermove', f) }, [])
  return <><header className="masthead"><h1>Portfolio</h1><p>Hi! I’m Khushi Bhavsar. Pick something up off my desk.</p></header>
    <div className="room">
      {obj('traditional', 'Traditional art', <Img item={by('traditional')[2]} />)}
      {obj('video', 'Video editing', <Img item={by('video')[1]} />)}
      {obj('digital', 'Digital art', <><Img item={by('digital')[3]} /><Img item={by('digital')[7]} /></>)}
      {obj('graphics', 'Graphic design', <Img item={by('graphics')[0]} />)}
      {obj('content', 'Content creation', <Img item={by('content')[2]} />)}
      {obj('mockups', 'Merchandise', <Product name="Tote bag" art={by('mockups')[8]} colour={colours[0]} />)}
      {obj('branding', 'Branding', <><Img item={cover} /><Img item={logo} /></>)}
    </div></>
}
