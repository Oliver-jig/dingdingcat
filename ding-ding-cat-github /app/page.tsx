'use client'

import Image from 'next/image'
import { useCallback, useRef, useState } from 'react'

type Format = 'svg' | 'gif'
type Festival = typeof FESTIVALS[number]
type Pick = { label: string; prompt: string }

const FESTIVALS = [
  {
    id: 'general', label: 'General', hex: '#4DB969', ltHex: '#EEF9F1', bdHex: '#A6DDB5',
    hint: 'Classic tram rides, city scenes, everyday charm',
    desc: 'general TramPlus sticker with Hong Kong tram culture, city motion, and clean brand energy',
    picks: [
      { label: 'Classic Tram Ride', prompt: 'riding happily on a classic Hong Kong tram with confident energy' },
      { label: 'City Explorer', prompt: 'exploring the city with a bright and welcoming expression' },
      { label: 'Bell Helmet Hero', prompt: 'standing proudly with the signature bell helmet in a clean sticker pose' },
      { label: 'Team Greeting', prompt: 'waving hello in a friendly greeting pose for a brand sticker' },
      { label: 'Workshop Ready', prompt: 'holding a simple notebook in a polished creative studio scene' },
      { label: 'Choose for Me', prompt: 'create a polished general TramPlus sticker with a balanced, versatile pose' },
    ],
  },
  {
    id: 'lunar', label: 'Lunar New Year', hex: '#C75948', ltHex: '#FFF4F1', bdHex: '#EAB8AF',
    hint: 'Red envelopes, lanterns, gold coins, fireworks',
    desc: 'Lunar New Year with red lanterns, gold coins, fireworks, lucky symbols',
    picks: [
      { label: 'Lantern Dance', prompt: 'dancing gracefully with glowing red lanterns and firecrackers' },
      { label: 'Red Envelope', prompt: 'holding a lucky red envelope, excited expression' },
      { label: 'Lucky Dragon', prompt: 'riding proudly on a golden lucky dragon' },
      { label: 'Fireworks', prompt: 'watching spectacular colorful fireworks light up the sky' },
      { label: 'Tangyuan', prompt: 'eating sweet sticky rice tangyuan balls with a happy smile' },
      { label: 'Cheongsam', prompt: 'wearing an elegant traditional red cheongsam dress' },
    ],
  },
  {
    id: 'christmas', label: 'Christmas', hex: '#4DB969', ltHex: '#EEF9F1', bdHex: '#A6DDB5',
    hint: 'Santa hat, Christmas tree, snow, presents',
    desc: 'Christmas with Christmas tree, Santa hat, snow, presents, reindeer',
    picks: [
      { label: 'Santa Hat', prompt: 'wearing a fluffy red Santa hat, merry and jolly' },
      { label: 'Gift Box', prompt: 'unwrapping a big Christmas present with excitement' },
      { label: 'Snowman', prompt: 'building a cheerful snowman in a snowy field' },
      { label: 'Reindeer Ride', prompt: 'riding Rudolph the red-nosed reindeer through the sky' },
      { label: 'Cookies', prompt: 'baking Christmas cookies wearing a tiny chef hat' },
      { label: 'Caroling', prompt: 'singing Christmas carols holding a tiny songbook' },
    ],
  },
  {
    id: 'halloween', label: 'Halloween', hex: '#FFB34F', ltHex: '#FFF7EA', bdHex: '#FFD79B',
    hint: 'Pumpkin, witch hat, bats, spooky night',
    desc: 'Halloween with jack-o-lantern, witch hat, bats, spooky dark night, moon',
    picks: [
      { label: 'Pumpkin', prompt: 'sitting inside a glowing carved jack-o-lantern' },
      { label: 'Witch Hat', prompt: 'casting a spell wearing a classic pointed witch hat' },
      { label: 'Bat Wings', prompt: 'flying with tiny bat wings under a full moon' },
      { label: 'Ghost Costume', prompt: 'dressed as an adorable ghost costume' },
      { label: 'Spider Web', prompt: 'tangled in a spooky spider web with a startled face' },
      { label: 'Trick or Treat', prompt: 'trick or treating holding a candy bucket' },
    ],
  },
  {
    id: 'valentine', label: 'Valentine', hex: '#B94D9C', ltHex: '#FDF2FA', bdHex: '#E4AED8',
    hint: 'Hearts, roses, love letters, romance',
    desc: 'Valentine with hearts, roses, love letters, cupid arrow, romance',
    picks: [
      { label: 'Love Letter', prompt: 'writing a heartfelt love letter with a quill pen' },
      { label: 'Roses', prompt: 'holding a beautiful bouquet of red roses' },
      { label: 'Cupid Arrow', prompt: 'struck by a cupid arrow with heart-shaped eyes' },
      { label: 'Chocolates', prompt: 'presenting an elegant heart-shaped chocolate box' },
      { label: 'Celebration Toast', prompt: 'toasting with two tiny celebration glasses' },
      { label: 'Heart Cloud', prompt: 'floating happily on a pink cloud surrounded by hearts' },
    ],
  },
  {
    id: 'easter', label: 'Easter', hex: '#48B6C7', ltHex: '#EFFBFC', bdHex: '#A6DCE4',
    hint: 'Easter eggs, bunny ears, spring flowers, pastels',
    desc: 'Easter with colorful Easter eggs, bunny ears, spring flowers, pastel colors',
    picks: [
      { label: 'Easter Egg', prompt: 'carefully decorating a colorful Easter egg' },
      { label: 'Bunny Ears', prompt: 'hopping around happily wearing fluffy pink bunny ears' },
      { label: 'Cherry Blossoms', prompt: 'sitting peacefully in a field of cherry blossoms' },
      { label: 'Baby Chick', prompt: 'cuddling a tiny newly hatched baby chick' },
      { label: 'Candy Hunt', prompt: 'eagerly finding hidden Easter candies in the grass' },
      { label: 'Pastel Rainbow', prompt: 'skipping joyfully over a pastel rainbow' },
    ],
  },
  {
    id: 'midautumn', label: 'Mid-Autumn Festival', hex: '#F29B38', ltHex: '#FFF7E9', bdHex: '#F5C889',
    hint: 'Mooncakes, lantern glow, full moon, night sky',
    desc: 'Mid-Autumn Festival with full moon, lantern glow, mooncakes, and warm evening colors',
    picks: [
      { label: 'Mooncake Time', prompt: 'holding a mooncake proudly under the full moon' },
      { label: 'Lantern Walk', prompt: 'walking with a glowing lantern on a festive evening' },
      { label: 'Moon Gazing', prompt: 'looking up at a bright full moon with a calm happy smile' },
      { label: 'Harbour Night', prompt: 'enjoying a moonlit Hong Kong harbour night in sticker style' },
      { label: 'Family Gathering', prompt: 'celebrating a warm Mid-Autumn gathering with festive details' },
      { label: 'Choose for Me', prompt: 'create a polished Mid-Autumn sticker with moonlight and lantern details' },
    ],
  },
  {
    id: 'dragonboat', label: 'Dragon Boat Festival', hex: '#2E8F74', ltHex: '#EDF9F5', bdHex: '#9ED8C6',
    hint: 'Dragon boats, bamboo leaves, racing spirit, water',
    desc: 'Dragon Boat Festival with dragon boats, bamboo leaf dumplings, splashing water, and racing energy',
    picks: [
      { label: 'Dragon Boat Race', prompt: 'racing proudly on a dragon boat with energetic motion' },
      { label: 'Rice Dumpling', prompt: 'holding a traditional rice dumpling wrapped in bamboo leaves' },
      { label: 'Victory Pose', prompt: 'celebrating a strong finish after a dragon boat race' },
      { label: 'Water Splash', prompt: 'splashing through the water with dynamic festival energy' },
      { label: 'Team Captain', prompt: 'leading a dragon boat team with determined focus' },
      { label: 'Choose for Me', prompt: 'create a polished Dragon Boat Festival sticker with racing energy' },
    ],
  },
  {
    id: 'birthday', label: 'Birthday', hex: '#4DA9FF', ltHex: '#EEF6FF', bdHex: '#B5D7FA',
    hint: 'Cake, candles, ribbons, celebration',
    desc: 'birthday celebration with cake, candles, ribbons, confetti, and cheerful party details',
    picks: [
      { label: 'Birthday Cake', prompt: 'presenting a birthday cake with a cheerful smile' },
      { label: 'Wish Moment', prompt: 'making a birthday wish beside glowing candles' },
      { label: 'Party Hat', prompt: 'wearing a neat party hat in a celebratory pose' },
      { label: 'Gift Surprise', prompt: 'opening a surprise gift box with excitement' },
      { label: 'Celebrate Big', prompt: 'posing in a bright birthday celebration scene' },
      { label: 'Choose for Me', prompt: 'create a polished birthday sticker with cheerful celebration details' },
    ],
  },
]

const TONES = [
  { id: 'friendly', label: 'Friendly' },
  { id: 'bold', label: 'Bold' },
  { id: 'playful', label: 'Playful' },
] as const

const DETAIL_LEVELS = [
  { id: 'simple', label: 'Simple' },
  { id: 'detailed', label: 'Detailed' },
] as const

const LOADING_MSGS = ['Preparing the brief', 'Drawing Ding Ding Cat', 'Applying festival details', 'Finalising sticker file']

function encodeGIF(imgData: ImageData, w: number, h: number): Uint8Array {
  const pixels = imgData.data, totalPx = w * h, colorMap = new Map<number, number>(), palette: number[][] = []
  for (let i = 0; i < totalPx; i++) { const r = pixels[i * 4], g = pixels[i * 4 + 1], b = pixels[i * 4 + 2], k = (r << 16) | (g << 8) | b; if (!colorMap.has(k) && palette.length < 256) { colorMap.set(k, palette.length); palette.push([r, g, b]) } }
  let cd = 1; while ((1 << cd) < palette.length) cd++; const ts = 1 << cd; while (palette.length < ts) palette.push([0, 0, 0])
  const idx = new Uint8Array(totalPx); for (let i = 0; i < totalPx; i++) { const r = pixels[i * 4], g = pixels[i * 4 + 1], b = pixels[i * 4 + 2], k = (r << 16) | (g << 8) | b; idx[i] = colorMap.has(k) ? colorMap.get(k)! : 0 }
  const cc = ts, ec = ts + 1, bits: number[] = [], wb = (c: number, l: number) => { for (let i = 0; i < l; i++) bits.push((c >> i) & 1) }
  let cs = cd + 1; wb(cc, cs); const dict = new Map<string, number>(); let nc = ec + 1, mc = (1 << cs) - 1, ww = idx[0]
  for (let i = 1; i < totalPx; i++) { const k = idx[i], key = ww + '|' + k; if (dict.has(key)) { ww = dict.get(key)! } else { wb(ww, cs); dict.set(key, nc++); if (nc > mc && cs < 12) { cs++; mc = (1 << cs) - 1 } if (nc > 4095) { wb(cc, cs); dict.clear(); nc = ec + 1; cs = cd + 1; mc = (1 << cs) - 1 } ww = k } }
  wb(ww, cs); wb(ec, cs)
  const bb: number[] = [], sub: number[] = []; for (let i = 0; i < bits.length; i += 8) { let b = 0; for (let j = 0; j < 8 && i + j < bits.length; j++) b |= bits[i + j] << j; bb.push(b) }
  for (let i = 0; i < bb.length; i += 255) { const c = bb.slice(i, i + 255); sub.push(c.length, ...c) } sub.push(0)
  const gct = palette.flatMap(([r, g, b]) => [r, g, b]); while (gct.length < ts * 3) gct.push(0, 0, 0)
  return new Uint8Array([71, 73, 70, 56, 57, 97, w & 0xFF, (w >> 8) & 0xFF, h & 0xFF, (h >> 8) & 0xFF, 0xF0 | (cd - 1), 0, 0, ...gct, 0x2C, 0, 0, 0, 0, w & 0xFF, (w >> 8) & 0xFF, h & 0xFF, (h >> 8) & 0xFF, 0, cd, ...sub, 0x3B])
}

const Ic = {
  chevronDown: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg>,
  check: (c = 'currentColor') => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg>,
  download: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>,
  refresh: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 102.13-9.36L1 10" /></svg>,
  spark: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L4 14h8l-1 8 9-12h-8l1-8z" /></svg>,
  cat: (c = 'currentColor') => <svg width="72" height="72" viewBox="0 0 80 80" fill="none"><path d="M19 39c0-14 9-24 21-24s21 10 21 24v10c0 11-9 19-21 19s-21-8-21-19V39z" fill="white" stroke={c} strokeWidth="3" /><path d="M25 27l-7-14 17 7M55 27l7-14-17 7" stroke={c} strokeWidth="3" strokeLinejoin="round" /><path d="M29 42h.1M51 42h.1" stroke={c} strokeWidth="5" strokeLinecap="round" /><path d="M36 50c2 2 6 2 8 0" stroke={c} strokeWidth="3" strokeLinecap="round" /><path d="M24 56c-7 0-12 3-16 8M56 56c7 0 12 3 16 8" stroke={c} strokeWidth="3" strokeLinecap="round" /></svg>,
  warning: () => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--tp-red)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 7v6" /><path d="M12 17h.01" /></svg>,
}

export default function Home() {
  const [festival, setFestival] = useState<Festival>(FESTIVALS[0])
  const [festDD, setFestDD] = useState(false)
  const [pickDD, setPickDD] = useState(false)
  const [selectedPick, setSelectedPick] = useState<Pick | null>(null)
  const [format, setFormat] = useState<Format>('svg')
  const [prompt, setPrompt] = useState('')
  const [tone, setTone] = useState<typeof TONES[number]['id']>('friendly')
  const [detailLevel, setDetailLevel] = useState<typeof DETAIL_LEVELS[number]['id']>('simple')
  const [image, setImage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loadingMsg, setLoadingMsg] = useState(LOADING_MSGS[0])
  const msgTimer = useRef<NodeJS.Timeout | null>(null)
  const imgRef = useRef<HTMLImageElement | null>(null)

  const pickFestival = (f: Festival) => {
    setFestival(f); setFestDD(false); setSelectedPick(null); setPickDD(false); setImage(null); setError(null); setPrompt('')
  }

  const pickQuick = (p: Pick) => {
    setSelectedPick(p); setPickDD(false); setPrompt(p.prompt)
  }

  const generate = useCallback(async (customPrompt?: string) => {
    const q = customPrompt ?? prompt
    if (!q.trim()) return
    setLoading(true); setError(null); setImage(null); setLoadingMsg(LOADING_MSGS[0])
    let i = 0
    msgTimer.current = setInterval(() => { i = (i + 1) % LOADING_MSGS.length; setLoadingMsg(LOADING_MSGS[i]) }, 1700)
    try {
      const toneText = tone === 'bold' ? 'bold and high-contrast' : tone === 'playful' ? 'playful and lively' : 'friendly and clear'
      const detailText = detailLevel === 'detailed' ? 'more detailed' : 'clean and simple'
      const res = await fetch('/api/generate', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `${q}. Tone: ${toneText}. Detail level: ${detailText}.`,
          festival: festival.label,
          festivalDesc: festival.desc,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Generation failed')
      setImage(data.image)
    } catch (e: any) { setError(e.message) }
    finally { setLoading(false); if (msgTimer.current) clearInterval(msgTimer.current) }
  }, [prompt, festival, tone, detailLevel])

  const downloadImg = useCallback(() => {
    const img = imgRef.current
    if (!img || !image) return
    const w = img.naturalWidth || 512, h = img.naturalHeight || 512
    const name = `ding-ding-cat-${festival.id}-${Date.now()}.${format}`
    const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h
    const ctx = canvas.getContext('2d')!; ctx.drawImage(img, 0, 0)
    if (format === 'svg') {
      const b64 = canvas.toDataURL('image/png')
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><image width="${w}" height="${h}" href="${b64}"/></svg>`
      const blob = new Blob([svg], { type: 'image/svg+xml' })
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); URL.revokeObjectURL(a.href)
    } else {
      const gif = encodeGIF(ctx.getImageData(0, 0, w, h), w, h)
      const blob = new Blob([gif as BlobPart], { type: 'image/gif' })
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); URL.revokeObjectURL(a.href)
    }
  }, [image, format, festival])

  const reset = () => { setImage(null); setPrompt(''); setError(null); setSelectedPick(null) }
  const f = festival

  return (
    <main className="page-shell" onClick={() => { setFestDD(false); setPickDD(false) }}>
      <div className="brand-wash" />
      <nav className="topbar" onClick={(e) => e.stopPropagation()}>
        <Image src="/tramplus-green.svg" alt="TramPlus" width={166} height={29} priority className="brand-logo" />
        <div className="topbar-meta">
          <span>Ding Ding Cat Studio</span>
          <span>Sticker Generator</span>
        </div>
      </nav>

      <section className="hero-grid">
        <div className="hero-panel">
          <div className="eyebrow">TramPlus Creative Tool</div>
          <h1>Create clean Ding Ding Cat stickers.</h1>
          <p>Fast, friendly, and ready for TramPlus.</p>
          <div className="brand-note">
            <span>Brand</span>
            <strong className="brand-wordmark"><span className="tram">Tram</span><span className="plus">Plus</span></strong>
            <small>where engineering excellence meets education</small>
          </div>
        </div>

        <div className="workbench" onClick={(e) => e.stopPropagation()}>
          <div className="card-header">
            <div>
              <span className="eyebrow">Create</span>
              <h2>Sticker Brief</h2>
            </div>
            <div className="format-toggle" aria-label="Download format">
              {(['svg', 'gif'] as Format[]).map(fmt => (
                <button
                  key={fmt}
                  type="button"
                  onClick={(e) => { e.preventDefault(); setFormat(fmt) }}
                  className={format === fmt ? 'active' : ''}
                  aria-pressed={format === fmt}
                >
                  {fmt.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="field-grid">
            <div className="field-block dropdown-block">
              <label>Festival Style</label>
              <button className={`select-button ${festDD ? 'open' : ''}`} style={{ borderColor: festDD ? f.hex : undefined, boxShadow: festDD ? `0 0 0 4px ${f.hex}22` : undefined }} onClick={() => { setFestDD(o => !o); setPickDD(false) }}>
                <span><i style={{ background: f.hex }} />{f.label}</span>
                <b className={festDD ? 'rotated' : ''}>{Ic.chevronDown()}</b>
              </button>
              {festDD && <div className="menu-list festival-menu">
                {FESTIVALS.map(fest => (
                  <button key={fest.id} onClick={() => pickFestival(fest)} className={fest.id === f.id ? 'selected' : ''} style={{ color: fest.id === f.id ? fest.hex : undefined, background: fest.id === f.id ? fest.ltHex : undefined }}>
                    <span><i style={{ background: fest.hex }} />{fest.label}</span>
                    {fest.id === f.id && Ic.check(fest.hex)}
                  </button>
                ))}
              </div>}
            </div>

            <div className="field-block dropdown-block">
              <label>Quick Pick</label>
              <button className={`select-button ${pickDD ? 'open' : ''}`} onClick={() => { setPickDD(o => !o); setFestDD(false) }}>
                <span className={selectedPick ? '' : 'muted'}>{selectedPick ? selectedPick.label : 'Choose a quick pick'}</span>
                <b className={pickDD ? 'rotated' : ''}>{Ic.chevronDown()}</b>
              </button>
              {pickDD && <div className="menu-list">
                {f.picks.map(p => (
                  <button key={p.label} onClick={() => pickQuick(p)} className={selectedPick?.label === p.label ? 'selected' : ''}>
                    <span>{p.label}</span>
                    {selectedPick?.label === p.label && Ic.check('var(--tp-green)')}
                  </button>
                ))}
              </div>}
            </div>
          </div>

          <div className="field-grid">
            <div className="field-block">
              <label>Tone</label>
              <div className="detail-toggle">
                {TONES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTone(item.id)}
                    className={tone === item.id ? 'active' : ''}
                    aria-pressed={tone === item.id}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="field-block">
              <label>Detail Level</label>
              <div className="detail-toggle">
                {DETAIL_LEVELS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setDetailLevel(item.id)}
                    className={detailLevel === item.id ? 'active' : ''}
                    aria-pressed={detailLevel === item.id}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="field-block">
            <label>Describe Your Sticker</label>
            <div className="prompt-row">
              <input value={prompt} onChange={e => setPrompt(e.target.value)} onKeyDown={e => e.key === 'Enter' && !loading && generate()} placeholder="Example: riding on a classic Hong Kong tram" disabled={loading} />
              <button className="primary-action" onClick={() => generate()} disabled={loading || !prompt.trim()}>{Ic.spark()}Generate</button>
            </div>
            <p className="helper-text">Quick picks already fill the prompt, and the tone controls keep the result consistent.</p>
          </div>

          <div className="action-row">
            <button onClick={downloadImg} className="download-cta" disabled={!image || loading}>
              {Ic.download()}Download image
            </button>
            <button onClick={reset} className="secondary-cta" disabled={loading}>
              {Ic.refresh()}Reset
            </button>
          </div>

          <div className="hint-strip" style={{ background: f.ltHex, borderColor: f.bdHex, color: f.hex }}>
            <span style={{ background: f.hex }} />{f.hint}
          </div>
        </div>
      </section>

      <section className="studio-grid">
        <div className="preview-card" style={{ borderColor: image || loading ? f.hex : undefined, boxShadow: image || loading ? `0 0 0 5px ${f.hex}14, var(--shadow-card)` : undefined }}>
          <div className="preview-topline">
            <span>Preview Canvas</span>
            <strong style={{ color: f.hex }}>{f.label}</strong>
          </div>

          <div className="preview-stage">
            {!loading && !image && !error && <div className="empty-state">{Ic.cat('var(--tp-green)')}<p>Your generated sticker will appear here.</p></div>}
            {loading && <div className="loading-state"><div className="cat-bounce">{Ic.cat(f.hex)}</div><p style={{ color: f.hex }}>{loadingMsg}</p><div className="dot-row">{[0, 1, 2].map(i => <span key={i} style={{ background: f.hex, animationDelay: `${i * 0.15}s` }} />)}</div></div>}
            {error && !loading && <div className="error-state">{Ic.warning()}<p>{error}</p><button onClick={reset}>Try Again</button></div>}
            {image && !loading && <div className="result-wrap"><img ref={imgRef} src={image} alt="Ding Ding Cat sticker" crossOrigin="anonymous" className="sticker-pop" /><div className="result-actions"><button onClick={downloadImg} className="download-button">{Ic.download()}Download {format.toUpperCase()}</button><button onClick={reset} className="reset-button" aria-label="Reset sticker">{Ic.refresh()}</button></div></div>}
          </div>

          {image && !loading && <div className="download-bar"><span className="download-note">Your file is ready to save.</span></div>}
        </div>

      </section>

      <footer className="footer-mark">
        <Image src="/tramplus-green.svg" alt="TramPlus" width={122} height={21} className="footer-logo" />
        <span>where engineering excellence meets education</span>
      </footer>
    </main>
  )
}
