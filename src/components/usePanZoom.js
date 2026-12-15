// Zoom (mouse wheel or buttons) and drag-to-move for an SVG, by changing its viewBox.
// A drag is not treated as a click, so clicking routes and cities still works after moving the map.

import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'

const MAX_ZOOM = 5
const WHEEL_STEP = 1.2
const DRAG_THRESHOLD = 5 // pixels the mouse must move before it counts as a drag

// svgRef: a ref to the <svg> element. width/height: the size of the full map in SVG units.
export function usePanZoom(svgRef, width, height) {
  const view = reactive({ x: 0, y: 0, w: width }) // the visible part of the map
  const viewHeight = computed(() => (view.w * height) / width)
  const zoom = computed(() => width / view.w) // 1 = the whole map
  const viewBox = computed(() => `${view.x} ${view.y} ${view.w} ${viewHeight.value}`)
  const isDragging = ref(false)

  // Keeps the view inside the map.
  function clamp() {
    view.w = Math.min(width, Math.max(width / MAX_ZOOM, view.w))
    view.x = Math.min(width - view.w, Math.max(0, view.x))
    view.y = Math.min(height - viewHeight.value, Math.max(0, view.y))
  }

  // A point on the screen, in map coordinates.
  function toMap(clientX, clientY) {
    return new DOMPoint(clientX, clientY).matrixTransform(svgRef.value.getScreenCTM().inverse())
  }

  // Zooms in (factor > 1) or out (factor < 1), keeping the point under the mouse in the same place.
  function zoomAt(factor, clientX, clientY) {
    const point = toMap(clientX, clientY)
    const oldWidth = view.w
    view.w = Math.min(width, Math.max(width / MAX_ZOOM, oldWidth / factor))
    const k = view.w / oldWidth
    view.x = point.x - (point.x - view.x) * k
    view.y = point.y - (point.y - view.y) * k
    clamp()
  }

  // For zoom buttons: zoom around the middle of the screen.
  function zoomBy(factor) {
    const rect = svgRef.value.getBoundingClientRect()
    zoomAt(factor, rect.left + rect.width / 2, rect.top + rect.height / 2)
  }

  function reset() {
    Object.assign(view, { x: 0, y: 0, w: width })
  }

  // Smoothly moves the view so that (x, y) is in the middle at the given zoom level.
  // On a long way it zooms out a little in the middle of the move, like a flight over the map.
  let animation = null
  function flyTo(x, y, targetZoom, duration = 1800) {
    cancelAnimationFrame(animation)
    const from = { cx: view.x + view.w / 2, cy: view.y + viewHeight.value / 2, w: view.w }
    const toW = width / targetZoom
    const distance = Math.hypot(x - from.cx, y - from.cy)
    const extraWidth = Math.max(0, Math.min(width, distance * 1.3) - Math.max(from.w, toW))
    const start = performance.now()

    function step(now) {
      const t = Math.min(1, (now - start) / duration)
      const e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2 // ease in and out
      view.w = from.w + (toW - from.w) * e + Math.sin(Math.PI * e) * extraWidth
      const cx = from.cx + (x - from.cx) * e
      const cy = from.cy + (y - from.cy) * e
      view.x = cx - view.w / 2
      view.y = cy - (view.w * height) / width / 2
      clamp()
      if (t < 1) animation = requestAnimationFrame(step)
    }
    animation = requestAnimationFrame(step)
  }
  onBeforeUnmount(() => cancelAnimationFrame(animation))

  function onWheel(event) {
    zoomAt(event.deltaY < 0 ? WHEEL_STEP : 1 / WHEEL_STEP, event.clientX, event.clientY)
  }

  // Dragging: follows the mouse while the left button is held down.
  let drag = null
  let didDrag = false

  function onPointerDown(event) {
    if (event.button !== 0) return
    const pixelsPerUnit = svgRef.value.getScreenCTM().a
    drag = { startX: event.clientX, startY: event.clientY, viewX: view.x, viewY: view.y, pixelsPerUnit }
    didDrag = false
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
  }

  function onPointerMove(event) {
    const dx = event.clientX - drag.startX
    const dy = event.clientY - drag.startY
    if (!didDrag && Math.hypot(dx, dy) < DRAG_THRESHOLD) return
    didDrag = true
    isDragging.value = true
    view.x = drag.viewX - dx / drag.pixelsPerUnit
    view.y = drag.viewY - dy / drag.pixelsPerUnit
    clamp()
  }

  function onPointerUp() {
    drag = null
    isDragging.value = false
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('pointerup', onPointerUp)
  }

  // Use as a capturing click listener on the svg: stops the click that ends a drag from selecting anything.
  function onClickCapture(event) {
    if (didDrag) {
      event.stopPropagation()
      didDrag = false
    }
  }

  // If the map closes in the middle of a drag, stop listening to the mouse.
  onBeforeUnmount(onPointerUp)

  // The size of the svg on screen, kept up to date when the window is resized.
  const screenSize = reactive({ w: 0, h: 0 })
  function measure() {
    const rect = svgRef.value.getBoundingClientRect()
    screenSize.w = rect.width
    screenSize.h = rect.height
  }
  onMounted(() => {
    measure()
    window.addEventListener('resize', measure)
  })
  onBeforeUnmount(() => window.removeEventListener('resize', measure))

  // Where a point on the map is on screen, in pixels from the svg's top-left corner.
  // It follows zooming and dragging, e.g. for a popup that sits next to a city.
  function toScreen(x, y) {
    const scale = Math.min(screenSize.w / view.w, screenSize.h / viewHeight.value)
    const offsetX = (screenSize.w - view.w * scale) / 2
    const offsetY = (screenSize.h - viewHeight.value * scale) / 2
    return { left: offsetX + (x - view.x) * scale, top: offsetY + (y - view.y) * scale }
  }

  return { flyTo, toScreen, viewBox, zoom, isDragging, zoomBy, reset, onWheel, onPointerDown, onClickCapture }
}
