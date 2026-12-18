export const CANVAS_WIDTH = 1920
export const CANVAS_HEIGHT = 1080

/** 以 1920×1080 为设计基准的版面参数，后续图层均从这里取坐标 */
export const LAYOUT = {
  title: { x: 170, y: 130, maxWidth: 780, size: 76 },
  subtitle: { x: 230, y: 220, maxWidth: 700, size: 46 },
} as const
