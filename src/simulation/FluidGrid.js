export class FluidGrid {
  constructor(cols, rows) {
    this.cols = cols
    this.rows = rows
    this.buf0 = new Float32Array(cols * rows)
    this.buf1 = new Float32Array(cols * rows)
  }

  idx(x, y) {
    const cx = Math.max(0, Math.min(this.cols - 1, x))
    const cy = Math.max(0, Math.min(this.rows - 1, y))
    return cy * this.cols + cx
  }

  disturb(fx, fy, force, radius = 8) {
    const cx = Math.floor(fx * this.cols)
    const cy = Math.floor(fy * this.rows)
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        const d = Math.sqrt(dx * dx + dy * dy)
        if (d > radius) continue
        const f = (1 - d / radius) * (1 - d / radius)
        this.buf0[this.idx(cx + dx, cy + dy)] -= force * f
      }
    }
  }

  step() {
    const { cols, rows, buf0, buf1 } = this
    
    for (let y = 1; y < rows - 1; y++) {
      for (let x = 1; x < cols - 1; x++) {
        const i = y * cols + x
        const lap = buf0[i-1] + buf0[i+1] + buf0[i-cols] + buf0[i+cols] - 4 * buf0[i]
        buf1[i] = buf0[i] * 2 - buf1[i] + lap * 0.25
        buf1[i] *= 0.985 
      }
    }
    
    this.buf0 = this.buf1
    this.buf1 = buf0
  }

  sample(fx, fy) {
    const { cols, rows, buf0 } = this
    const x = Math.max(0, Math.min(cols - 2, Math.floor(fx * cols)))
    const y = Math.max(0, Math.min(rows - 2, Math.floor(fy * rows)))
    const tx = fx * cols - x
    const ty = fy * rows - y
    const i = y * cols + x
    return (
      buf0[i]         * (1 - tx) * (1 - ty) +
      buf0[i + 1]     * tx       * (1 - ty) +
      buf0[i + cols]  * (1 - tx) * ty +
      buf0[i + cols + 1] * tx    * ty
    )
  }

  
  get current() { return this.buf0 }
}