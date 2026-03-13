export const lerp = (a, b, t) => a + (b - a) * t
export const clamp = (v, min, max) => Math.min(max, Math.max(min, v))
export const map = (v, a, b, c, d) => c + ((v - a) / (b - a)) * (d - c)
export const dist = (x1, y1, x2, y2) => Math.sqrt((x2-x1)**2 + (y2-y1)**2)
export const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

export const easeOutQuart = x => 1 - Math.pow(1 - x, 4)
export const easeInOutSine = x => -(Math.cos(Math.PI * x) - 1) / 2

export const normalFromHeightmap = (grid, x, y, cols, rows, scale = 8) => {
  const safe = (gx, gy) => {
    const cx = clamp(gx, 0, cols - 1)
    const cy = clamp(gy, 0, rows - 1)
    return grid[cy * cols + cx] || 0
  }
  const dX = safe(x + 1, y) - safe(x - 1, y)
  const dY = safe(x, y + 1) - safe(x, y - 1)
  const len = Math.sqrt(dX * dX + dY * dY + scale * scale)
  return { nx: -dX / len, ny: -dY / len, nz: scale / len }
}