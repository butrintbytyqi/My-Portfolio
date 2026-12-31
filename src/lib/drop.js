// Draws Pika's body as real water: each pixel follows a ray of light that bends into the
// drop, loses its red on the way through, and bends out again into a bright studio.
// The outline matches the still picture in DropBody.jsx.

const VERTEX = `
attribute vec2 at;
varying vec2 p;
void main() { p = at * 1.4; gl_Position = vec4(at, 0.0, 1.0); }`;

const FRAGMENT = `
precision highp float;
varying vec2 p;
uniform float time;
uniform vec2 tip;      // how far the tip trails behind
uniform float ripple;  // 0 to 1, after a landing or while moving
uniform float voice;   // 0 to 1
uniform float air;     // 0 when sitting, 1 when in the air
uniform vec3 ground;   // color of what Pika sits on
uniform float pixel;   // size of a pixel

const vec3 LIGHT = vec3(-0.50, 0.76, 0.52);

// Distance to the surface: a ball pulled up to a tip.
float water(vec3 q) {
  q.y += 0.12;
  float up = max(q.y + 0.1, 0.0);
  q.xz -= up * up * vec2(tip.x + sin(time * 1.7) * 0.02, sin(time * 1.3) * 0.03);
  float r = length(q);
  float turn = acos(clamp(q.y / max(r, 0.001), -1.0, 1.0));
  float edge = 0.76 + 0.36 * exp(-pow(turn / 0.40, 1.35));
  // Slow swell, then the faster waves of a landing and of the voice.
  edge += 0.010 * sin(q.x * 3.1 + time * 1.9) * sin(q.y * 2.7 - time * 1.4 + q.z * 2.0);
  edge += ripple * 0.016 * sin(turn * 7.0 - time * 17.0) * smoothstep(0.1, 0.8, turn);
  edge += voice * 0.010 * sin(turn * 11.0 - time * 15.0) * smoothstep(0.3, 1.0, turn);
  return (r - edge) * 0.72;
}

vec3 normalAt(vec3 q) {
  vec2 e = vec2(0.006, -0.006);
  return normalize(e.xyy * water(q + e.xyy) + e.yyx * water(q + e.yyx) +
                   e.yxy * water(q + e.yxy) + e.xxx * water(q + e.xxx));
}

float box(vec2 q, vec2 size, float soft) {
  vec2 d = abs(q) - size;
  return 1.0 - smoothstep(0.0, soft, max(d.x, d.y));
}

// What the water reflects and what is seen through it: a white room with a window on the
// upper left, a strip light on the right and dark edges, which make glass look like glass.
vec3 room(vec3 d) {
  vec3 color = mix(ground * 0.96, vec3(0.97, 0.99, 1.0), smoothstep(-0.55, 0.05, d.y));
  float side = length(d.xy);
  color *= mix(vec3(1.0), vec3(0.30, 0.42, 0.62), smoothstep(0.45, 0.95, side) * (1.0 - 0.6 * smoothstep(0.0, 0.8, d.y)));
  // A soft fall of light across the back wall gives the water depth.
  color *= 0.86 + 0.26 * smoothstep(-0.5, 0.5, dot(d.xy, vec2(-0.55, 0.80)));
  vec3 across = normalize(cross(vec3(0.0, 1.0, 0.0), LIGHT));
  vec3 upward = cross(LIGHT, across);
  float facing = dot(d, normalize(LIGHT));
  if (facing > 0.0) {
    vec2 w = vec2(dot(d, across), dot(d, upward)) / facing;
    float pane = box(w, vec2(0.34, 0.42), 0.05);
    pane *= 1.0 - 0.75 * box(w, vec2(0.018, 1.0), 0.02) - 0.75 * box(w - vec2(0.0, 0.03), vec2(1.0, 0.018), 0.02);
    color += 4.5 * max(pane, 0.0);
  }
  color += 1.1 * box(vec2(d.x - 0.93, d.y + 0.02), vec2(0.02, 0.26), 0.10) * step(0.0, d.z);
  return color;
}

void main() {
  // Into the drop
  vec3 eye = vec3(p, 1.0);
  float near = 1.0;
  bool hit = false;
  for (int i = 0; i < 44; i++) {
    float d = water(eye);
    near = min(near, d);
    if (d < 0.0015) { hit = true; break; }
    eye.z -= d;
    if (eye.z < -0.9) break;
  }

  // The shadow below, with the light the drop gathers in its middle.
  vec2 s = (p - vec2(0.10, -0.90)) / vec2(0.74, 0.13);
  float shadow = exp(-dot(s, s) * 1.6) * 0.34 * (1.0 - air);
  vec2 c = (p - vec2(0.20, -0.92)) / vec2(0.30, 0.055);
  float caustic = exp(-dot(c, c) * 1.5) * 0.55 * (1.0 - air);
  vec4 under = vec4(vec3(0.02, 0.10, 0.32) * shadow, shadow);
  under = mix(under, vec4(0.62, 0.86, 1.0, 1.0), caustic * 0.6);

  float cover = hit ? 1.0 : 1.0 - smoothstep(0.0, pixel * 1.1, near);
  if (cover <= 0.0) { gl_FragColor = under; return; }

  vec3 n = normalAt(eye);
  if (n.z < 0.02) n = normalize(vec3(n.xy, 0.02));
  vec3 look = vec3(0.0, 0.0, -1.0);
  float fresnel = 0.02 + 0.98 * pow(1.0 - max(n.z, 0.16), 5.0);

  // Through the drop to its far side
  vec3 inward = refract(look, n, 1.0 / 1.33);
  vec3 at = eye - n * 0.012;
  float way = 0.0;
  for (int i = 0; i < 26; i++) {
    float d = -water(at + inward * way);
    if (d < 0.0015) break;
    way += d * 1.15;
  }
  vec3 m = -normalAt(at + inward * way);
  // Some light leaves here. The flatter it arrives, the more is mirrored back inside.
  float c1 = dot(inward, m);
  float leaves = 1.0 - 1.769 * (1.0 - c1 * c1);
  float mirrored = 1.0 - smoothstep(0.0, 0.42, leaves);
  vec3 through = vec3(0.0);
  if (mirrored < 1.0) {
    vec3 green = refract(inward, m, 1.33);
    vec3 red = mix(green, refract(inward, m, 1.31), 0.999 * step(0.06, leaves));
    vec3 blue = mix(green, refract(inward, m, 1.35), 0.999 * step(0.06, leaves));
    through = vec3(room(red).r, room(green).g, room(blue).b);
  }
  if (mirrored > 0.0) {
    vec3 back = reflect(inward, m);
    vec3 start = at + inward * way + m * 0.012;
    float more = 0.0;
    for (int i = 0; i < 14; i++) {
      float d = -water(start + back * more);
      if (d < 0.002) break;
      more += d * 1.2;
    }
    vec3 k = -normalAt(start + back * more);
    vec3 leave = refract(back, k, 1.33);
    if (dot(leave, leave) < 0.01) leave = reflect(back, k);
    through = mix(through, room(leave) * 0.85 + vec3(0.10, 0.14, 0.18), mirrored);
    way += more * mirrored * 0.6;
  }

  // Water keeps the blue and swallows the red.
  vec3 color = through * exp(-way * vec3(0.98, 0.32, 0.03));
  // Light gathers on the side away from the window.
  float gather = max(dot(normalize(n.xy + 0.0001), normalize(vec2(0.55, -0.80))), 0.0);
  color += vec3(0.35, 0.72, 1.0) * pow(gather, 4.0) * smoothstep(0.12, 0.55, 1.0 - n.z) * (1.0 - fresnel) * 0.75;

  color = mix(color, room(reflect(look, n)), fresnel);
  // Reflections of the lights, brighter than the eye would see them so they read when small.
  vec3 shine = max(room(reflect(look, n)) - 1.05, 0.0);
  color += shine * 0.20;

  // Soften the brightest light instead of cutting it off.
  color = mix(color, 1.0 - exp(-color * 1.6), 0.45);
  color = clamp(color, 0.0, 1.0);
  gl_FragColor = mix(under, vec4(color, 1.0), cover);
}`;

// Starting WebGL can hold up the page on some computers, so it starts a moment after Pika
// is on screen and compiles in the background. `onReady` is called with the first frame.
// Without WebGL it never is, and the drawing in DropBody.jsx stays.
export function createDrop(canvas, onReady) {
  let paint = null;
  let timer = setTimeout(() => {
    const compiled = compile(canvas);
    if (!compiled) return;
    const check = () => {
      if (!compiled.done()) timer = setTimeout(check, 50);
      else paint = compiled.start();
    };
    check();
  }, 100);
  let shown = false;

  return {
    draw(look) {
      if (!paint) return;
      paint(look);
      if (!shown) onReady();
      shown = true;
    },
    stop: () => clearTimeout(timer),
  };
}

function compile(canvas) {
  const shown = window.innerWidth < 720 ? 64 : 108;
  const size = Math.round(shown * 1.4 * Math.min(window.devicePixelRatio || 1, 2));
  canvas.width = size;
  canvas.height = size;
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  if (!gl) return null;

  const background = gl.getExtension('KHR_parallel_shader_compile');
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return {
    done: () => !background || gl.getProgramParameter(program, background.COMPLETION_STATUS_KHR),
    start: () => (gl.getProgramParameter(program, gl.LINK_STATUS) ? painter(gl, program, size) : null),
  };
}

function painter(gl, program, size) {
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(program, 'at');
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const uniform = (name) => gl.getUniformLocation(program, name);
  const time = uniform('time');
  const names = ['tip', 'ripple', 'voice', 'air', 'ground'];
  const places = Object.fromEntries(names.map((name) => [name, uniform(name)]));
  const pixel = uniform('pixel');
  gl.uniform1f(pixel, 2.8 / size);

  // On a computer that cannot keep up, draw fewer pixels rather than move less smoothly.
  let last = 0;
  let slow = 0;
  const keepUp = () => {
    const now = performance.now();
    const gap = now - last;
    last = now;
    if (gap > 200 || size < 110) return; // back from another tab, or already small
    slow = gap > 24 ? slow + 1 : Math.max(slow - 0.5, 0);
    if (slow < 30) return;
    slow = 0;
    size = Math.round(size * 0.7);
    gl.canvas.width = size;
    gl.canvas.height = size;
    gl.uniform1f(pixel, 2.8 / size);
  };

  return ({ seconds, tip, ripple, voice, air, ground }) => {
    keepUp();
    gl.viewport(0, 0, size, size);
    // Kept small, since large numbers make the waves jumpy on some phones.
    gl.uniform1f(time, seconds % 628.3185);
    gl.uniform2f(places.tip, tip, 0);
    gl.uniform1f(places.ripple, ripple);
    gl.uniform1f(places.voice, voice);
    gl.uniform1f(places.air, air);
    gl.uniform3f(places.ground, ...ground);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
