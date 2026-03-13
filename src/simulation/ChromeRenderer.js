export function renderMercury(ctx, grid, W, H, t) {
  const imgData = ctx.createImageData(W, H)
  const data = imgData.data

  const L1 = { x: -0.4, y: -0.6, z: 0.7 }  
  const L2 = { x: 0.6,  y: 0.3,  z: 0.5 }  
  const L3 = { x: 0.0,  y: 0.8,  z: 0.3 }  

  const eps = 1 / Math.min(W, H)

  for (let py = 0; py < H; py++) {
    for (let px = 0; px < W; px++) {
      const fx = px / W
      const fy = py / H
      const h = grid.sample(fx, fy)

      const hx = (grid.sample(fx + eps, fy) - grid.sample(fx - eps, fy)) / (2 * eps)
      const hy = (grid.sample(fx, fy + eps) - grid.sample(fx, fy - eps)) / (2 * eps)
      const scale = 8
      const len = Math.sqrt(hx * hx + hy * hy + scale * scale)
      const nx = -hx / len
      const ny = -hy / len
      const nz = scale / len

      
      const d1 = Math.max(0, nx * L1.x + ny * L1.y + nz * L1.z)
      const d2 = Math.max(0, nx * L2.x + ny * L2.y + nz * L2.z)
      const d3 = Math.max(0, nx * L3.x + ny * L3.y + nz * L3.z)

      
      const sp1 = Math.pow(d1, 48) * 255
      const sp2 = Math.pow(d2, 32) * 180

      
      const envAngle = (Math.atan2(ny, nx) / (Math.PI * 2) + 0.5 + t * 0.0002) % 1
      const envR = Math.sin(envAngle * Math.PI * 2) * 25
      const envG = Math.sin(envAngle * Math.PI * 2 + 2.1) * 20
      const envB = Math.sin(envAngle * Math.PI * 2 + 4.2) * 30

      
      const base = 120 + d1 * 80 + d2 * 40 + h * 15
      let r = base + sp1 + sp2 * 0.6 + envR + 10
      let g = base + sp1 + sp2 * 0.7 + envG
      let b = base + sp1 * 0.9 + sp2 + envB + 15

      
      const ex = Math.min(px / 80, 1) * Math.min((W - px) / 80, 1)
      const ey = Math.min(py / 80, 1) * Math.min((H - py) / 80, 1)
      const depth = 0.6 + ex * ey * 0.4

      const i = (py * W + px) * 4
      data[i]     = Math.min(255, Math.max(0, r * depth)) | 0
      data[i + 1] = Math.min(255, Math.max(0, g * depth)) | 0
      data[i + 2] = Math.min(255, Math.max(0, b * depth)) | 0
      data[i + 3] = 255
    }
  }

  ctx.putImageData(imgData, 0, 0)

  
  const vig = ctx.createRadialGradient(W/2, H/2, H*0.15, W/2, H/2, H*0.8)
  vig.addColorStop(0, 'rgba(0,0,0,0)')
  vig.addColorStop(1, 'rgba(0,0,8,0.65)')
  ctx.fillStyle = vig
  ctx.fillRect(0, 0, W, H)
}