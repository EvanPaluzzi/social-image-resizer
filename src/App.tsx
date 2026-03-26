import { useState, useRef, useCallback, useEffect } from 'react'

interface Preset {
  label: string
  width: number
  height: number
  circle?: boolean
  platform: string
}

const PRESETS: Preset[] = [
  { label: 'Header',          platform: 'X',         width: 1500, height: 500  },
  { label: 'Profile',         platform: 'X',         width: 400,  height: 400,  circle: true },
  { label: 'Square Post',     platform: 'Instagram',  width: 1080, height: 1080 },
  { label: 'Portrait Post',   platform: 'Instagram',  width: 1080, height: 1350 },
  { label: 'Reel Cover',      platform: 'Instagram',  width: 420,  height: 654  },
  { label: 'Profile',         platform: 'Instagram',  width: 320,  height: 320,  circle: true },
  { label: 'Banner',          platform: 'YouTube',    width: 2560, height: 1440 },
  { label: 'Profile',         platform: 'YouTube',    width: 800,  height: 800,  circle: true },
  { label: 'Background',      platform: 'LinkedIn',   width: 1584, height: 396  },
  { label: 'Profile',         platform: 'LinkedIn',   width: 400,  height: 400,  circle: true },
  { label: 'Profile',         platform: 'Facebook',   width: 196,  height: 196,  circle: true },
]

const PLATFORM_ORDER = ['X', 'Instagram', 'YouTube', 'LinkedIn', 'Facebook']

const PLATFORM_COLOR: Record<string, string> = {
  X:         '#e7e9ea',
  Instagram: '#e1306c',
  YouTube:   '#ff4444',
  LinkedIn:  '#0a84ff',
  Facebook:  '#4f9ef8',
}

const POPULAR_SIZES = [
  { name: 'Instagram Post',       dims: '1080 × 1080' },
  { name: 'Instagram Portrait',   dims: '1080 × 1350' },
  { name: 'Instagram Profile',    dims: '320 × 320'   },
  { name: 'X Header',             dims: '1500 × 500'  },
  { name: 'X Profile',            dims: '400 × 400'   },
  { name: 'LinkedIn Background',  dims: '1584 × 396'  },
  { name: 'YouTube Banner',       dims: '2560 × 1440' },
  { name: 'YouTube Profile',      dims: '800 × 800'   },
  { name: 'Facebook Profile',     dims: '196 × 196'   },
]

function PlatformIcon({ platform, size = 14 }: { platform: string; size?: number }) {
  const s = { width: size, height: size, flexShrink: 0 as const }
  if (platform === 'X') return (
    <svg style={s} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.26 5.636 5.905-5.636zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
  if (platform === 'Instagram') return (
    <svg style={s} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  )
  if (platform === 'YouTube') return (
    <svg style={s} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  )
  if (platform === 'LinkedIn') return (
    <svg style={s} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )
  if (platform === 'Facebook') return (
    <svg style={s} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  )
  return null
}

const PREVIEW_MAX = 480

function getPreviewDims(width: number, height: number) {
  const ratio = width / height
  if (ratio >= 1) {
    const w = Math.min(width, PREVIEW_MAX)
    return { w, h: Math.round(w / ratio) }
  } else {
    const h = Math.min(height, PREVIEW_MAX)
    return { w: Math.round(h * ratio), h }
  }
}

function clampOffset(
  raw: { x: number; y: number },
  zoom: number,
  imgNaturalSize: { w: number; h: number },
  cropW: number,
  cropH: number,
  scale: number,
): { x: number; y: number } {
  if (imgNaturalSize.w === 0) return raw
  const dispW = imgNaturalSize.w * zoom * scale
  const dispH = imgNaturalSize.h * zoom * scale
  const prevW = cropW * scale
  const prevH = cropH * scale
  const maxX = Math.max(0, (dispW - prevW) / 2)
  const maxY = Math.max(0, (dispH - prevH) / 2)
  return {
    x: Math.max(-maxX, Math.min(maxX, raw.x)),
    y: Math.max(-maxY, Math.min(maxY, raw.y)),
  }
}

export default function App() {
  const [imageSrc, setImageSrc] = useState<string | null>(null)
  const [presetIdx, setPresetIdx] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [imgNaturalSize, setImgNaturalSize] = useState({ w: 0, h: 0 })
  const [isDragOver, setIsDragOver] = useState(false)
  const [hasDragged, setHasDragged] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [dropdownStep, setDropdownStep] = useState<'platform' | 'preset'>('platform')
  const [dropdownPlatform, setDropdownPlatform] = useState<string>('')
  const [sizesOpen, setSizesOpen] = useState(false)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const preset = PRESETS[presetIdx]
  const { w: prevW, h: prevH } = getPreviewDims(preset.width, preset.height)
  const scale = prevW / preset.width

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  useEffect(() => {
    if (!imageSrc || imgNaturalSize.w === 0) return
    const fitZoom = Math.max(preset.width / imgNaturalSize.w, preset.height / imgNaturalSize.h)
    setZoom(fitZoom)
    setOffset({ x: 0, y: 0 })
  }, [imageSrc, presetIdx, imgNaturalSize, preset.width, preset.height])

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = (e) => { setImageSrc(e.target?.result as string); setHasDragged(false) }
    reader.readAsDataURL(file)
  }, [])

  const onFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    const file = e.dataTransfer.files?.[0]
    if (file) handleFile(file)
  }

  const onImgLoad = () => {
    if (imgRef.current) {
      setImgNaturalSize({ w: imgRef.current.naturalWidth, h: imgRef.current.naturalHeight })
    }
  }

  const onMouseDown = (e: React.MouseEvent) => {
    if (!imageSrc) return
    e.preventDefault()
    setDragging(true)
    setHasDragged(true)
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y })
  }

  const onTouchStart = (e: React.TouchEvent) => {
    if (!imageSrc) return
    const t = e.touches[0]
    setDragging(true)
    setHasDragged(true)
    setDragStart({ x: t.clientX - offset.x, y: t.clientY - offset.y })
  }

  const onMouseMove = useCallback((e: MouseEvent) => {
    if (!dragging) return
    const raw = { x: e.clientX - dragStart.x, y: e.clientY - dragStart.y }
    setOffset(clampOffset(raw, zoom, imgNaturalSize, preset.width, preset.height, scale))
  }, [dragging, dragStart, zoom, imgNaturalSize, preset.width, preset.height, scale])

  const onTouchMove = useCallback((e: TouchEvent) => {
    if (!dragging) return
    const t = e.touches[0]
    const raw = { x: t.clientX - dragStart.x, y: t.clientY - dragStart.y }
    setOffset(clampOffset(raw, zoom, imgNaturalSize, preset.width, preset.height, scale))
  }, [dragging, dragStart, zoom, imgNaturalSize, preset.width, preset.height, scale])

  const onMouseUp = useCallback(() => setDragging(false), [])

  useEffect(() => {
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('touchend', onMouseUp)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onMouseUp)
    }
  }, [onMouseMove, onMouseUp, onTouchMove])

  const handleZoomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newZoom = parseFloat(e.target.value)
    setZoom(newZoom)
    setOffset(prev => clampOffset(prev, newZoom, imgNaturalSize, preset.width, preset.height, scale))
  }

  const handleDownload = () => {
    if (!imageSrc || imgNaturalSize.w === 0) return

    const canvas = document.createElement('canvas')
    canvas.width  = preset.width
    canvas.height = preset.height
    const ctx = canvas.getContext('2d')!
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'

    const img = new Image()
    img.onload = () => {
      const fullOffsetX = offset.x / scale
      const fullOffsetY = offset.y / scale
      const scaledW = imgNaturalSize.w * zoom
      const scaledH = imgNaturalSize.h * zoom
      const imgX = (preset.width  - scaledW) / 2 + fullOffsetX
      const imgY = (preset.height - scaledH) / 2 + fullOffsetY
      const sx = -imgX / zoom
      const sy = -imgY / zoom
      const sw =  preset.width  / zoom
      const sh =  preset.height / zoom

      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, preset.width, preset.height)

      const slug = `${preset.platform.toLowerCase()}_${preset.label.replace(/\s+/g, '_').toLowerCase()}`
      const link = document.createElement('a')
      link.download = `${slug}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    }
    img.src = imageSrc
  }

  const dispW = imgNaturalSize.w * zoom * scale
  const dispH = imgNaturalSize.h * zoom * scale
  const imgLeft = (prevW - dispW) / 2 + offset.x
  const imgTop = (prevH - dispH) / 2 + offset.y
  const minZoom = imgNaturalSize.w > 0
    ? Math.max(preset.width / imgNaturalSize.w, preset.height / imgNaturalSize.h)
    : 0.5

  return (
    <div
      className="min-h-screen flex flex-col items-center px-4 pt-14 pb-16 relative overflow-hidden"
      style={{ background: '#0e0a07' }}
    >
      {/* Ambient orange glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 70% 45% at 50% 10%, rgba(180,60,0,0.22) 0%, transparent 70%)',
          zIndex: 0,
        }}
      />

      <div className="relative z-10 w-full flex flex-col items-center">

        {/* Badge */}
        <div
          className="mb-8 flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase"
          style={{
            border: '1px solid rgba(249,115,22,0.35)',
            color: '#f97316',
            background: 'rgba(249,115,22,0.07)',
            letterSpacing: '0.12em',
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: '#f97316', boxShadow: '0 0 6px #f97316' }}
          />
          Free · No Upload Required
        </div>

        {/* Hero heading */}
        <div className="mb-3 text-center">
          <h1
            className="font-bold leading-tight"
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
              color: '#f5ede3',
              letterSpacing: '-0.02em',
            }}
          >
            Resize for any platform.
          </h1>
          <h2
            className="font-bold leading-tight"
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
              color: '#f97316',
              fontStyle: 'italic',
              letterSpacing: '-0.02em',
            }}
          >
            In seconds.
          </h2>
        </div>

        <p className="text-center mb-10 max-w-sm" style={{ color: '#8a7060', fontSize: '0.95rem', lineHeight: 1.6 }}>
          Crop & export pixel-perfect images for every social network — all in your browser, nothing uploaded.
        </p>

        {/* Card */}
        <div
          className="w-full max-w-lg rounded-2xl flex flex-col gap-5 p-6"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(249,115,22,0.15)',
            boxShadow: '0 0 60px rgba(180,60,0,0.1), inset 0 1px 0 rgba(255,255,255,0.04)',
          }}
        >
          {/* Upload zone */}
          <div
            className="rounded-xl flex flex-col items-center justify-center gap-3 transition-all"
            style={{
              border: isDragOver
                ? '1.5px dashed #f97316'
                : imageSrc
                  ? '1px solid rgba(249,115,22,0.2)'
                  : '1.5px dashed rgba(249,115,22,0.25)',
              background: isDragOver ? 'rgba(249,115,22,0.06)' : 'rgba(0,0,0,0.2)',
              padding: imageSrc ? '10px 16px' : '40px 16px',
              cursor: imageSrc ? 'default' : 'pointer',
            }}
            onClick={() => !imageSrc && fileInputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setIsDragOver(true) }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={onDrop}
          >
            {!imageSrc ? (
              <>
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)' }}
                >
                  <svg className="w-5 h-5" style={{ color: '#f97316' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                  </svg>
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium" style={{ color: '#d4b896' }}>
                    Drop an image, or{' '}
                    <span style={{ color: '#f97316', textDecoration: 'underline', textDecorationStyle: 'dotted' }}>browse</span>
                  </p>
                  <p className="text-xs mt-1" style={{ color: '#5a4030' }}>PNG · JPG · WEBP · GIF</p>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: '#f97316', boxShadow: '0 0 5px #f97316' }}
                  />
                  <span className="text-xs" style={{ color: '#8a7060' }}>Image loaded</span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setImageSrc(null)
                    setImgNaturalSize({ w: 0, h: 0 })
                    if (fileInputRef.current) fileInputRef.current.value = ''
                  }}
                  className="text-xs flex items-center gap-1 transition-colors"
                  style={{ color: '#5a4030' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#d4b896')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#5a4030')}
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Change image
                </button>
              </div>
            )}
          </div>
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={onFileInput} />

          {imageSrc && (
            <>
              <div style={{ height: 1, background: 'rgba(249,115,22,0.1)' }} />

              {/* Premium preset dropdown */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#5a4030', letterSpacing: '0.1em' }}>
                  Platform Preset
                </label>

                <div ref={dropdownRef} className="relative">
                  <button
                    onClick={() => { setDropdownOpen(o => { if (!o) setDropdownStep('platform'); return !o; }) }}
                    className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left transition-all"
                    style={{
                      background: dropdownOpen ? 'rgba(249,115,22,0.07)' : 'rgba(0,0,0,0.3)',
                      border: dropdownOpen ? '1px solid rgba(249,115,22,0.45)' : '1px solid rgba(249,115,22,0.2)',
                      boxShadow: dropdownOpen ? '0 0 0 3px rgba(249,115,22,0.08)' : 'none',
                      outline: 'none',
                    }}
                  >
                    <span
                      className="flex items-center justify-center w-7 h-7 rounded-lg flex-shrink-0"
                      style={{
                        background: `${PLATFORM_COLOR[preset.platform]}18`,
                        border: `1px solid ${PLATFORM_COLOR[preset.platform]}30`,
                        color: PLATFORM_COLOR[preset.platform],
                      }}
                    >
                      <PlatformIcon platform={preset.platform} size={13} />
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-sm font-medium leading-tight" style={{ color: '#e8d8c4' }}>
                        {preset.platform} · {preset.label}
                      </span>
                      <span className="block text-xs leading-tight mt-0.5" style={{ color: '#5a4030' }}>
                        {preset.width} × {preset.height} px{preset.circle ? ' · Circle' : ''}
                      </span>
                    </span>
                    <svg
                      className="w-4 h-4 flex-shrink-0 transition-transform"
                      style={{ color: '#f97316', transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                      fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {dropdownOpen && (
                    <div
                      className="absolute left-0 right-0 top-full mt-2 rounded-xl z-50 overflow-hidden"
                      style={{
                        background: '#110b07',
                        border: '1px solid rgba(249,115,22,0.2)',
                        boxShadow: '0 16px 48px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.03)',
                        backdropFilter: 'blur(16px)',
                      }}
                    >
                      {dropdownStep === 'platform' ? (
                        <div className="py-1.5">
                          {PLATFORM_ORDER.map((platform, pi) => {
                            const color = PLATFORM_COLOR[platform]
                            const count = PRESETS.filter(p => p.platform === platform).length
                            const isActivePlatform = preset.platform === platform
                            return (
                              <button
                                key={platform}
                                onClick={() => { setDropdownPlatform(platform); setDropdownStep('preset') }}
                                className="w-full flex items-center gap-3 px-3.5 py-3 text-left transition-all"
                                style={{
                                  borderTop: pi > 0 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                                  background: isActivePlatform ? 'rgba(249,115,22,0.06)' : 'transparent',
                                }}
                                onMouseEnter={e => { if (!isActivePlatform) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.03)' }}
                                onMouseLeave={e => { if (!isActivePlatform) (e.currentTarget as HTMLButtonElement).style.background = 'transparent' }}
                              >
                                <span
                                  className="flex items-center justify-center w-8 h-8 rounded-lg flex-shrink-0"
                                  style={{ background: `${color}18`, border: `1px solid ${color}28`, color }}
                                >
                                  <PlatformIcon platform={platform} size={15} />
                                </span>
                                <span className="flex-1">
                                  <span className="block text-sm font-semibold" style={{ color: isActivePlatform ? '#f5ede3' : '#c4a882' }}>
                                    {platform}
                                  </span>
                                  <span className="block text-xs mt-0.5" style={{ color: '#3a2a1a' }}>
                                    {count} format{count !== 1 ? 's' : ''}
                                  </span>
                                </span>
                                {isActivePlatform ? (
                                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: '#f97316', boxShadow: '0 0 6px #f97316' }} />
                                ) : (
                                  <svg className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#3a2a1a' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                  </svg>
                                )}
                              </button>
                            )
                          })}
                        </div>
                      ) : (
                        <div>
                          <div className="flex items-center gap-2.5 px-3 py-2.5" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                            <button
                              onClick={() => setDropdownStep('platform')}
                              className="flex items-center justify-center w-6 h-6 rounded-md transition-all flex-shrink-0"
                              style={{ color: '#8a7060', background: 'rgba(255,255,255,0.05)' }}
                              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#f5ede3' }}
                              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#8a7060' }}
                            >
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                              </svg>
                            </button>
                            <span
                              className="flex items-center justify-center w-6 h-6 rounded-md flex-shrink-0"
                              style={{
                                background: `${PLATFORM_COLOR[dropdownPlatform]}18`,
                                border: `1px solid ${PLATFORM_COLOR[dropdownPlatform]}28`,
                                color: PLATFORM_COLOR[dropdownPlatform],
                              }}
                            >
                              <PlatformIcon platform={dropdownPlatform} size={12} />
                            </span>
                            <span
                              className="text-xs font-bold tracking-widest uppercase"
                              style={{ color: PLATFORM_COLOR[dropdownPlatform], opacity: 0.85, letterSpacing: '0.12em' }}
                            >
                              {dropdownPlatform}
                            </span>
                          </div>
                          <div className="py-1">
                            {PRESETS.map((pr, i) => {
                              if (pr.platform !== dropdownPlatform) return null
                              const isSelected = i === presetIdx
                              const color = PLATFORM_COLOR[dropdownPlatform]
                              return (
                                <button
                                  key={i}
                                  onClick={() => { setPresetIdx(i); setDropdownOpen(false) }}
                                  className="w-full flex items-center gap-3 px-4 py-3 text-left transition-all"
                                  style={{
                                    background: isSelected ? 'rgba(249,115,22,0.08)' : 'transparent',
                                    borderLeft: isSelected ? `2px solid ${color}` : '2px solid transparent',
                                  }}
                                  onMouseEnter={e => { if (!isSelected) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.03)' }}
                                  onMouseLeave={e => { if (!isSelected) (e.currentTarget as HTMLButtonElement).style.background = 'transparent' }}
                                >
                                  <span className="flex-1">
                                    <span className="block text-sm font-medium" style={{ color: isSelected ? '#f5ede3' : '#9a8070' }}>
                                      {pr.label}
                                    </span>
                                    <span className="block text-xs mt-0.5 tabular-nums" style={{ color: '#3a2a1a' }}>
                                      {pr.width} × {pr.height} px
                                    </span>
                                  </span>
                                  <span className="flex items-center gap-2 flex-shrink-0">
                                    {pr.circle && (
                                      <span
                                        className="text-xs px-1.5 py-0.5 rounded-full"
                                        style={{
                                          background: `${color}15`,
                                          color,
                                          border: `1px solid ${color}28`,
                                          fontSize: '0.65rem',
                                        }}
                                      >
                                        Circle
                                      </span>
                                    )}
                                    {isSelected && (
                                      <svg className="w-3.5 h-3.5" style={{ color: '#f97316' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                      </svg>
                                    )}
                                  </span>
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Crop preview */}
              <div className="flex flex-col items-center gap-2">
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#5a4030', letterSpacing: '0.1em' }}>
                    Crop Preview
                  </span>
                  <span className="text-xs tabular-nums" style={{ color: '#3a2a1a' }}>
                    {preset.width} × {preset.height} px
                  </span>
                </div>

                <div className="flex justify-center w-full">
                  <div
                    className="relative overflow-hidden select-none"
                    style={{
                      width: prevW,
                      height: prevH,
                      cursor: dragging ? 'grabbing' : 'grab',
                      borderRadius: 12,
                      border: '1px solid rgba(249,115,22,0.2)',
                      backgroundImage: 'repeating-conic-gradient(#1a110a 0% 25%, #130c07 0% 50%)',
                      backgroundSize: '14px 14px',
                      boxShadow: '0 0 30px rgba(180,60,0,0.12)',
                      flexShrink: 0,
                    }}
                    onMouseDown={onMouseDown}
                    onTouchStart={onTouchStart}
                  >
                    <img
                      ref={imgRef}
                      src={imageSrc}
                      onLoad={onImgLoad}
                      draggable={false}
                      alt=""
                      style={{
                        position: 'absolute',
                        left: imgLeft,
                        top: imgTop,
                        width: dispW,
                        height: dispH,
                        pointerEvents: 'none',
                        userSelect: 'none',
                      }}
                    />

                    {/* Circle overlay */}
                    {preset.circle && (
                      <>
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            background: `radial-gradient(circle ${Math.min(prevW, prevH) / 2 - 2}px at center, transparent 99%, rgba(0,0,0,0.65) 100%)`,
                          }}
                        />
                        <div
                          className="absolute pointer-events-none"
                          style={{
                            left: (prevW - Math.min(prevW, prevH)) / 2,
                            top: (prevH - Math.min(prevW, prevH)) / 2,
                            width: Math.min(prevW, prevH),
                            height: Math.min(prevW, prevH),
                            borderRadius: '50%',
                            border: '2px solid rgba(249,115,22,0.6)',
                            boxShadow: '0 0 0 9999px rgba(0,0,0,0.5), 0 0 12px rgba(249,115,22,0.3)',
                          }}
                        />
                      </>
                    )}

                    {/* Drag hint overlay */}
                    {!hasDragged && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 10 }}>
                        <div
                          className="flex items-center gap-2 px-3.5 py-2 rounded-full"
                          style={{
                            background: 'rgba(14,10,7,0.72)',
                            border: '1px solid rgba(249,115,22,0.35)',
                            backdropFilter: 'blur(6px)',
                            boxShadow: '0 2px 16px rgba(0,0,0,0.5)',
                          }}
                        >
                          <svg className="w-4 h-4 flex-shrink-0" style={{ color: '#f97316' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                              d="M8 9l4-4 4 4M8 15l4 4 4-4M3 12h4m10 0h4" />
                          </svg>
                          <span className="text-xs font-medium whitespace-nowrap" style={{ color: '#d4b896' }}>
                            Drag to reposition
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Corner brackets */}
                    <div className="absolute inset-0 pointer-events-none">
                      {([
                        ['top-0 left-0', 'border-t-2 border-l-2', 'rounded-tl'],
                        ['top-0 right-0', 'border-t-2 border-r-2', 'rounded-tr'],
                        ['bottom-0 left-0', 'border-b-2 border-l-2', 'rounded-bl'],
                        ['bottom-0 right-0', 'border-b-2 border-r-2', 'rounded-br'],
                      ] as const).map(([pos, borders, radius]) => (
                        <div
                          key={pos}
                          className={`absolute ${pos} w-4 h-4 ${borders} ${radius}`}
                          style={{ borderColor: 'rgba(249,115,22,0.5)' }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-xs" style={{ color: hasDragged ? '#3a2a1a' : '#6a4a2a' }}>
                  {hasDragged ? 'Drag to reposition' : 'Click and drag the image to frame your shot'}
                </p>
              </div>

              {/* Zoom */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#5a4030', letterSpacing: '0.1em' }}>
                    Zoom
                  </label>
                  <span className="text-xs tabular-nums" style={{ color: '#8a7060' }}>{Math.round(zoom * 100)}%</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#5a4030' }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                  </svg>
                  <input
                    type="range"
                    min={minZoom}
                    max={Math.max(5, minZoom * 4)}
                    step={0.01}
                    value={zoom}
                    onChange={handleZoomChange}
                    className="flex-1 orange-slider"
                  />
                  <svg className="w-5 h-5 flex-shrink-0" style={{ color: '#5a4030' }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>

              {/* Download */}
              <button
                onClick={handleDownload}
                className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all"
                style={{
                  background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                  color: '#1a0800',
                  boxShadow: '0 4px 24px rgba(249,115,22,0.35)',
                  fontSize: '0.88rem',
                  letterSpacing: '0.01em',
                }}
                onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 4px 32px rgba(249,115,22,0.55)')}
                onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 4px 24px rgba(249,115,22,0.35)')}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download {preset.width}×{preset.height} PNG
              </button>
            </>
          )}
        </div>

        {/* Trust row */}
        {!imageSrc && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {['Instant access', 'No signup', 'Nothing uploaded'].map(item => (
              <span key={item} className="flex items-center gap-1.5 text-xs" style={{ color: '#3a2a1a' }}>
                <svg className="w-3.5 h-3.5" style={{ color: '#f97316' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </span>
            ))}
          </div>
        )}

        {/* Trust section */}
        <div className="mt-20 max-w-lg w-full text-center">
          <h3
            className="font-bold mb-3"
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: '1.35rem',
              color: '#c4a882',
              letterSpacing: '-0.01em',
            }}
          >
            Fast, simple image resizing for social media.
          </h3>
          <p className="mb-3" style={{ color: '#5a4030', fontSize: '0.9rem', lineHeight: 1.75 }}>
            Upload your image, choose a social media preset, crop to fit, and download. No design experience needed.
          </p>
          <p style={{ color: '#3a2a1a', fontSize: '0.85rem', lineHeight: 1.75 }}>
            Everything happens in your browser — your images never leave your device. Perfect for creators, marketers, and anyone who needs quick social graphics.
          </p>
        </div>

        {/* Popular sizes (collapsible) */}
        <div className="mt-8 max-w-lg w-full">
          <button
            onClick={() => setSizesOpen(o => !o)}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm transition-all"
            style={{
              background: sizesOpen ? 'rgba(249,115,22,0.06)' : 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(249,115,22,0.12)',
              color: '#5a4030',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(249,115,22,0.22)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(249,115,22,0.12)')}
          >
            <svg className="w-3.5 h-3.5" style={{ color: '#f97316' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
            </svg>
            View popular social media sizes
            <svg
              className="w-3.5 h-3.5 transition-transform"
              style={{ color: '#5a4030', transform: sizesOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {sizesOpen && (
            <div
              className="mt-2 rounded-xl p-4 grid grid-cols-2 gap-2"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(249,115,22,0.1)',
              }}
            >
              {POPULAR_SIZES.map(({ name, dims }) => (
                <div
                  key={name}
                  className="px-3 py-2.5 rounded-lg"
                  style={{ background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.04)' }}
                >
                  <div className="text-xs font-medium" style={{ color: '#8a7060' }}>{name}</div>
                  <div className="text-xs mt-0.5 tabular-nums" style={{ color: '#3a2a1a' }}>{dims}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-20 w-full max-w-lg">
          <div style={{ height: 1, background: 'rgba(249,115,22,0.08)' }} />
          <div className="pt-8 pb-4 flex flex-col items-center gap-4">
            <div className="flex items-center gap-6">
              <a
                href="/privacy.html"
                className="text-xs transition-colors"
                style={{ color: '#3a2a1a', textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#8a7060')}
                onMouseLeave={e => (e.currentTarget.style.color = '#3a2a1a')}
              >
                Privacy
              </a>
              <a
                href="/contact.html"
                className="text-xs transition-colors"
                style={{ color: '#3a2a1a', textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#8a7060')}
                onMouseLeave={e => (e.currentTarget.style.color = '#3a2a1a')}
              >
                Contact
              </a>
            </div>
            <p className="text-xs text-center" style={{ color: '#2a1a10' }}>
              © 2024 Social Media Image Resizer. All processing happens in your browser — no images leave your device.
            </p>
          </div>
        </footer>

      </div>
    </div>
  )
}
