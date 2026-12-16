<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'

const canvas = ref(null)
let dispose

const vertex = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}`

// Un tramado de puntos cuyo tamaño y color siguen dos ondas lentas.
const fragment = `
precision mediump float;
uniform vec2 resolution;
uniform float time;

void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  float side = smoothstep(0.12, 0.9, uv.x);
  vec3 navy = vec3(18.0, 29.0, 69.0) / 255.0;
  vec3 blue = vec3(58.0, 75.0, 143.0) / 255.0;
  vec3 pink = vec3(217.0, 36.0, 133.0) / 255.0;

  vec2 cells = vec2(max(42.0, 74.0 * resolution.x / resolution.y), 74.0);
  vec2 grid = uv * cells;
  vec2 cell = (floor(grid) + 0.5) / cells;
  float crest = 0.49 + 0.18 * sin(cell.x * 5.8 + time * 0.43);
  float distanceToCrest = cell.y - crest;
  float distanceToEcho = distanceToCrest - 0.30;
  float ribbon = exp(-20.0 * distanceToCrest * distanceToCrest);
  float echo = exp(-34.0 * distanceToEcho * distanceToEcho);
  float wave = 0.5 + 0.5 * sin(cell.x * 15.0 - cell.y * 9.0 - time * 0.56);
  float strength = clamp(ribbon * (0.55 + 0.45 * wave) + echo * 0.28, 0.0, 1.0);
  float radius = 0.09 + 0.32 * strength;
  float dotMask = 1.0 - smoothstep(radius - 0.065, radius, length(fract(grid) - 0.5));
  vec3 glow = mix(blue, pink, ribbon * wave);
  vec3 background = mix(navy, glow, side * strength * 0.23);
  gl_FragColor = vec4(mix(background, glow, dotMask * side * (0.3 + 0.7 * strength)), 1.0);
}`

function compile(gl, type, source) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader
  gl.deleteShader(shader)
  return null
}

onMounted(() => {
  const element = canvas.value
  const gl = element.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' })
  if (!gl) return

  const vs = compile(gl, gl.VERTEX_SHADER, vertex)
  const fs = compile(gl, gl.FRAGMENT_SHADER, fragment)
  const program = gl.createProgram()
  if (program && vs && fs) {
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
  }
  if (vs) gl.deleteShader(vs)
  if (fs) gl.deleteShader(fs)
  if (!program || !gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (program) gl.deleteProgram(program)
    return
  }

  const geometry = gl.createBuffer()
  if (!geometry) {
    gl.deleteProgram(program)
    return
  }
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, geometry)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'position')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
  const resolution = gl.getUniformLocation(program, 'resolution')
  const time = gl.getUniformLocation(program, 'time')
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let frame = 0
  let visible = false
  let lost = false
  let elapsed = 0
  let lastFrame = 0

  function draw() {
    const width = Math.max(1, Math.min(element.clientWidth, 1440))
    const height = Math.max(1, Math.round(element.clientHeight * width / Math.max(1, element.clientWidth)))
    if (element.width !== width) element.width = width
    if (element.height !== height) element.height = height
    gl.viewport(0, 0, width, height)
    gl.uniform2f(resolution, width, height)
    gl.uniform1f(time, elapsed)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    element.style.opacity = '1'
  }

  function tick(now) {
    if (now - lastFrame >= 30) {
      elapsed += lastFrame ? Math.min(now - lastFrame, 50) / 1000 : 0
      lastFrame = now
      draw()
    }
    frame = requestAnimationFrame(tick)
  }

  function refresh() {
    cancelAnimationFrame(frame)
    if (lost) return
    lastFrame = 0
    draw()
    if (visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(tick)
  }

  const size = new ResizeObserver(refresh)
  size.observe(element)
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    refresh()
  })
  intersection.observe(element)
  function onContextLost() {
    lost = true
    element.style.opacity = '0'
    refresh()
  }
  element.addEventListener('webglcontextlost', onContextLost)
  document.addEventListener('visibilitychange', refresh)
  motion.addEventListener('change', refresh)
  refresh()

  dispose = () => {
    cancelAnimationFrame(frame)
    size.disconnect()
    intersection.disconnect()
    element.removeEventListener('webglcontextlost', onContextLost)
    document.removeEventListener('visibilitychange', refresh)
    motion.removeEventListener('change', refresh)
    gl.deleteBuffer(geometry)
    gl.deleteProgram(program)
  }
})

onBeforeUnmount(() => dispose?.())
</script>

<template>
  <canvas ref="canvas" aria-hidden="true"></canvas>
</template>

<style scoped>
canvas{position:absolute;inset:0;display:block;width:100%;height:100%;opacity:0;pointer-events:none;}
</style>
