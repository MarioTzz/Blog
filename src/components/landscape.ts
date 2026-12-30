import printUrl from '../assets/kanagawa.webp'

// The masks follow the engraved edges in the original 2172 × 724 print.
// Overlap the water behind each crest so the boats can ride their own swell.
function cutLayers(image: HTMLImageElement) {
  // Cache only the painted bounds of each layer, not five full-size canvases.
  function cut(x: number, y: number, width: number, height: number, outline: string) {
    const tile = document.createElement('canvas')
    tile.width = width
    tile.height = height
    const ctx = tile.getContext('2d')!
    ctx.translate(-x, -y)
    ctx.clip(new Path2D(outline))
    ctx.drawImage(image, 0, 0)
    return (target: CanvasRenderingContext2D) => target.drawImage(tile, x, y)
  }

  return {
    horizon: cut(
      830,
      540,
      796,
      135,
      `M830 540 H1626 V625 L1480 628 L1400 624 L1330 653
      L1300 675 H1120 L1080 645 L995 627 L964 612 L830 602 Z`,
    ),
    swell: cut(
      531,
      400,
      1641,
      324,
      `M531 565 L620 568 L808 580 L860 605
      C918 605 984 632 1100 651 Q1220 674 1330 655
      C1380 647 1390 626 1455 630 L1490 628 L1530 633 L1617 626
      L1700 540 L2172 400 V724 H534 Z`,
    ),
    breaker: cut(
      0,
      190,
      866,
      534,
      `M0 190 H832 V602 L740 608 L690 597 L624 565 L533 546
      C587 604 655 632 770 648 L866 724 H0 Z`,
    ),
    boat: cut(
      0,
      510,
      1440,
      214,
      `M0 587 Q52 577 72 571 C79 627 138 610 182 606
      C237 606 213 618 319 577 Q350 562 380 531
      C399 512 408 533 436 533 C455 535 463 575 521 576
      C544 573 557 600 591 600 C653 623 678 630 760 635
      C817 636 853 656 950 645 C1080 632 1124 683 1320 686 L1440 724 H0 Z`,
    ),
    foreground: cut(
      769,
      560,
      1403,
      164,
      `M769 724 C880 711 943 644 1040 665
      C1100 680 1190 712 1242 724 Z
      M1175 672 C1314 707 1435 673 1550 658
      C1635 645 1626 670 1770 649 C1920 611 2047 529 2172 586 V724 H1440 Z`,
    ),
  }
}

const tau = Math.PI * 2
const crestSpeed = tau / 5.8
type Layers = ReturnType<typeof cutLayers>

// Release the spray from the individual hooked tips, then let gravity take over.
const tips = [
  [533, 400],
  [581, 424],
  [636, 435],
  [676, 447],
  [706, 390],
]
function spray(ctx: CanvasRenderingContext2D, time: number) {
  ctx.save()
  for (let i = 0; i < 90; i++) {
    const [x, y] = tips[i % tips.length]
    const duration = 1.5 + (i % 7) * 0.1
    const age = (time + i * 0.618) % duration
    const release = crestSpeed * (time - age)
    const surge = Math.sin(release)
    const startX = x + 6 * surge - (y - 530) * 0.044 * surge
    const startY = y - 13 * Math.cos(release) + (x - 394) * 0.044 * surge
    const drift = 19 + ((i * 37) % 68) + 9 * surge
    const lift = 12 + ((i * 43) % 67)
    const radius = 0.9 + ((i * 23) % 17) * 0.11
    ctx.globalAlpha = Math.sin((age / duration) * Math.PI) * (0.65 + 0.2 * surge)
    ctx.fillStyle = i % 3 ? '#fff8e6' : '#88b4c7'
    ctx.beginPath()
    ctx.arc(startX + drift * age, startY - lift * age + 81 * age ** 2, radius, 0, tau)
    ctx.fill()
  }
  ctx.restore()
}

function paintSea(ctx: CanvasRenderingContext2D, layers: Layers, time: number) {
  function wave(
    draw: (ctx: CanvasRenderingContext2D) => void,
    pivotX: number,
    pivotY: number,
    x: number,
    y: number,
    angle: number,
  ) {
    ctx.save()
    ctx.translate(pivotX + x, pivotY + y)
    ctx.rotate(angle)
    ctx.translate(-pivotX, -pivotY)
    draw(ctx)
    ctx.restore()
  }

  // Each wave follows an orbit. The nearer waves lead the distant swell.
  const swell = (tau * time) / 7.6
  const crest = crestSpeed * time
  const front = (tau * time) / 4.9
  layers.horizon(ctx)
  spray(ctx, time)
  wave(layers.swell, 1212, 655, 7 * Math.sin(swell), -3 * Math.cos(swell), 0.009 * Math.sin(swell))
  wave(layers.breaker, 394, 530, 6 * Math.sin(crest), -13 * Math.cos(crest), 0.044 * Math.sin(crest))
  wave(layers.boat, 495, 635, -9 * Math.sin(front), -3 - 3 * Math.cos(front), -0.003 * Math.sin(front))
  wave(layers.foreground, 1460, 680, 9 * Math.cos(front), -3 + 3 * Math.sin(front), 0.0025 * Math.cos(front))
}

export function drawLandscape(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d')
  if (!context) return
  const ctx = context
  const image = new Image()
  let layers: Layers | undefined
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  let align = 0
  let visible = false
  let frame = 0
  let last = 0
  let time = 0

  function paint(reduced = false) {
    ctx.resetTransform()
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    const scale = Math.max(canvas.width / image.width, canvas.height / image.height)
    ctx.translate((canvas.width - image.width * scale) * align, canvas.height - image.height * scale)
    ctx.scale(scale, scale)
    if (reduced) {
      ctx.drawImage(image, 0, 0)
      return
    }
    // A small bleed keeps the side and bottom edges covered as the boats pitch.
    ctx.translate(-13, 0)
    ctx.scale(1.012, 1.012)
    layers ??= cutLayers(image)
    paintSea(ctx, layers, time)
  }

  function animate(now: number) {
    const elapsed = now - last
    if (elapsed >= 1000 / 30 - 0.5) {
      time += Math.min(elapsed / 1000, 0.1)
      last = now
      paint()
    }
    frame = requestAnimationFrame(animate)
  }

  function refresh() {
    cancelAnimationFrame(frame)
    if (!image.complete || !image.naturalWidth || !canvas.width || !canvas.height) return
    const reduced = still.matches
    paint(reduced)
    canvas.dataset.ready = ''
    if (visible && !document.hidden && !reduced) {
      last = performance.now()
      frame = requestAnimationFrame(animate)
    }
  }

  const size = new ResizeObserver(([{ contentRect }]) => {
    const ratio = Math.min(window.devicePixelRatio, 2)
    align = Number(getComputedStyle(canvas).getPropertyValue('--print-align'))
    canvas.width = Math.round(contentRect.width * ratio)
    canvas.height = Math.round(contentRect.height * ratio)
    refresh()
  })
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    refresh()
  })
  size.observe(canvas)
  observer.observe(canvas)
  still.addEventListener('change', refresh)
  document.addEventListener('visibilitychange', refresh)
  image.onload = refresh
  image.src = printUrl

  return () => {
    cancelAnimationFrame(frame)
    image.onload = null
    size.disconnect()
    observer.disconnect()
    still.removeEventListener('change', refresh)
    document.removeEventListener('visibilitychange', refresh)
  }
}
