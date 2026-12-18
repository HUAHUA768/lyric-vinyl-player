import { CANVAS_HEIGHT, CANVAS_WIDTH, LAYOUT } from './layout'

export type StageFrameInput = {
  background: CanvasImageSource | null
  title: string
  subtitle: string
}

/** 把素材按 cover 方式铺满画布（等比放大后居中裁切） */
function drawCover(ctx: CanvasRenderingContext2D, source: CanvasImageSource): void {
  const width = Number((source as { width?: number }).width)
  const height = Number((source as { height?: number }).height)
  if (!width || !height) return

  const scale = Math.max(CANVAS_WIDTH / width, CANVAS_HEIGHT / height)
  const drawWidth = width * scale
  const drawHeight = height * scale

  ctx.drawImage(
    source,
    (CANVAS_WIDTH - drawWidth) / 2,
    (CANVAS_HEIGHT - drawHeight) / 2,
    drawWidth,
    drawHeight,
  )
}

function drawOutlinedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  size: number,
): void {
  ctx.font = `700 ${size}px "Microsoft YaHei", "PingFang SC", sans-serif`
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  ctx.lineJoin = 'round'
  ctx.lineWidth = size * 0.14
  ctx.strokeStyle = 'rgba(12, 20, 44, 0.9)'
  ctx.strokeText(text, x, y)
  ctx.fillStyle = '#ffffff'
  ctx.fillText(text, x, y)
}

/**
 * 绘制一帧舞台画面。
 * 时间 t 是唯一时间来源：预览传入音频时钟，导出传入 帧号 / fps。
 */
export function drawFrame(ctx: CanvasRenderingContext2D, input: StageFrameInput, _t: number): void {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)

  if (input.background) {
    drawCover(ctx, input.background)
  } else {
    ctx.fillStyle = '#0b1020'
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)
  }

  drawOutlinedText(ctx, input.title, LAYOUT.title.x, LAYOUT.title.y, LAYOUT.title.size)
  drawOutlinedText(ctx, input.subtitle, LAYOUT.subtitle.x, LAYOUT.subtitle.y, LAYOUT.subtitle.size)
}
