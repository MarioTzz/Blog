// Each ridge is a section of the landscape, with peaks in normalized coordinates.
// Build its contour paths once per resize. Only the camera and birds move per frame.
type Peak = [center: number, radius: number, height: number]

const mountains: Peak[][] = [
  [[-.05, .09, .22], [.055, .048, .31], [.116, .058, .22], [.25, .12, .11],
    [.618, .085, .14], [.68, .06, .23], [.75, .047, .44], [.83, .103, .36], [1.04, .1, .32]],
  [[-.03, .11, .22], [.086, .047, .27], [.18, .135, .1], [.39, .075, .045],
    [.68, .072, .1], [.81, .108, .21], [.936, .086, .69], [1.09, .119, .46]],
  [[-.04, .09, .21], [.158, .104, .12], [.285, .073, .09], [.53, .056, .03],
    [.631, .082, .16], [.845, .095, .25], [.996, .105, .48]],
  [[-.03, .09, .1], [.156, .072, .16], [.323, .097, .113],
    [.635, .09, .092], [.845, .089, .33], [.985, .12, .15]],
]

function contours(width: number, height: number) {
  const samples = Math.min(840, Math.ceil(width / 2.3))
  const steps = width < 650 ? 20 : 32
  return mountains.map((peaks, k) => {
    const profile = Array.from({ length: samples + 1 }, (_, i) => {
      const x = i / samples * 1.12 - .06
      let h = .106 - k * .014
      for (const [center, radius, amplitude] of peaks)
        h += amplitude * Math.exp(-(Math.abs((x - center) / radius) ** 1.35))

      const rough = Math.sin(80*x + 7*k) + .56*Math.cos(130*x) + .25*Math.sin(256*x + k)
      return { x, h: h * (1 + rough * .028) }
    })

    const outline = new Path2D()
    const ink = new Path2D()
    for (let j = 0; j <= steps; j++) {
      const t = j / steps
      const line = new Path2D()
      for (const { x, h } of profile) {
        // Wider spacing low on the mountain, with a lateral twist in the contours.
        const bend = .028 * Math.sin(x * 17 + k * 4 + t * 4) * Math.sin(t * Math.PI)
        const ripple = .009 * Math.sin(64*x + 5*t + k) * Math.sin(t * Math.PI)
        const level = h * (1 - t ** 1.42) + ripple - t * .065
        line.lineTo(width * (x + bend), height * (1 - level))
      }
      if (j === 0) outline.addPath(line)
      ink.addPath(line)
    }
    const mask = new Path2D(outline)
    mask.lineTo(1.1 * width, 1.2 * height)
    mask.lineTo(-.1 * width, 1.2 * height)
    mask.closePath()
    return { mask, outline, ink }
  })
}

export function drawLandscape(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d')
  if (!context) return
  const ctx = context
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const scheme = matchMedia('(prefers-color-scheme: dark)')
  let width = 0
  let height = 0
  let ridges: ReturnType<typeof contours> = []
  let frame = 0
  let visible = false
  let time = 0
  let last = 0
  let ink = ''
  let paper = ''

  function bird(x: number, y: number, size: number, phase: number) {
    const up = Math.sin(phase) * .28 - .4
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(-.12 + .07 * Math.sin(phase / 3))
    ctx.scale(size, size)
    ctx.fillStyle = ink
    ctx.globalAlpha = .9
    ctx.beginPath()
    ctx.moveTo(-1, up)
    ctx.quadraticCurveTo(-.35, up - .05, 0, -.1)
    ctx.quadraticCurveTo(.3, up - .12, 1, up - .02)
    ctx.quadraticCurveTo(.4, up + .04, 0, .11)
    ctx.quadraticCurveTo(-.36, up + .07, -1, up)
    ctx.fill()
    ctx.restore()
  }

  function paint() {
    ctx.clearRect(0, 0, width, height)
    ctx.strokeStyle = ink
    ctx.fillStyle = paper
    ctx.lineJoin = 'round'
    ridges.forEach(({ mask, outline, ink: lines }, i) => {
      const phase = time * .34 + i * 1.6
      ctx.save()
      ctx.translate(width * .009 * Math.sin(phase), height * (1 - Math.cos(phase)) * .014)
      ctx.fill(mask)
      ctx.globalAlpha = .24 + i * .024
      ctx.lineWidth = .72
      ctx.stroke(outline)
      ctx.globalAlpha = .14 + i * .014
      ctx.lineWidth = .63
      ctx.stroke(lines)
      ctx.restore()
    })
    const x = width * (.812 + .035 * Math.sin(time * .24))
    const y = height * (.205 + .026 * Math.sin(time * .66))
    const scale = Math.min(11, Math.max(6, width * .0075))
    bird(x, y, scale, time * 2.6)
    bird(x + 2.95 * scale, y - 1.72 * scale + 3 * Math.sin(time), scale * .88, time * 2.6 + 2)
  }

  function animate(now: number) {
    if (now - last >= 1000 / 24) {
      time += Math.min((now - last) / 1000, .1)
      last = now
      paint()
    }
    frame = requestAnimationFrame(animate)
  }

  function refresh() {
    cancelAnimationFrame(frame)
    const style = getComputedStyle(canvas)
    ink = style.color
    paper = style.backgroundColor
    paint()
    if (visible && !document.hidden && !still.matches) {
      last = performance.now()
      frame = requestAnimationFrame(animate)
    }
  }

  const size = new ResizeObserver(() => {
    width = canvas.clientWidth
    height = canvas.clientHeight
    const ratio = Math.min(window.devicePixelRatio, 2)
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    ctx.scale(ratio, ratio)
    ridges = contours(width, height)
    refresh()
  })
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    refresh()
  })
  const theme = new MutationObserver(refresh)
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  size.observe(canvas)
  observer.observe(canvas)
  still.addEventListener('change', refresh)
  scheme.addEventListener('change', refresh)
  document.addEventListener('visibilitychange', refresh)

  return () => {
    cancelAnimationFrame(frame)
    size.disconnect()
    observer.disconnect()
    theme.disconnect()
    still.removeEventListener('change', refresh)
    scheme.removeEventListener('change', refresh)
    document.removeEventListener('visibilitychange', refresh)
  }
}
