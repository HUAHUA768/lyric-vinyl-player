import { useEffect, useRef } from 'react'
import { drawFrame } from '@/render/drawFrame'
import { CANVAS_HEIGHT, CANVAS_WIDTH } from '@/render/layout'

const FALLBACK_BACKGROUND = '/fallback/moon-night.jpg'

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!ctx) return

    let cancelled = false
    const image = new Image()
    image.onload = async () => {
      await document.fonts.ready
      if (cancelled) return
      drawFrame(
        ctx,
        {
          background: image,
          title: '《一弯明月》',
          subtitle: 'cover by: 歌手名',
        },
        0,
      )
    }
    image.src = FALLBACK_BACKGROUND

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="app">
      <div className="stage">
        <canvas ref={canvasRef} width={CANVAS_WIDTH} height={CANVAS_HEIGHT} />
      </div>
    </div>
  )
}
