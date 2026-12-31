// Draws Pika's body: a drop of water, lit from the upper left. The outline is a
// circle pulled to a tip at the top, and the shading treats it as a glass dome.

const VERTEX = `
attribute vec2 at;
varying vec2 p;
void main() { p = at * 1.4; gl_Position = vec4(at, 0.0, 1.0); }`;

const FRAGMENT = `
precision highp float;
varying vec2 p;
uniform float time;
uniform vec2 speed;   // -1 to 1
uniform float voice;  // 0 to 1

// Height of the dome above the page, below 0 outside the drop.
float dome(vec2 q) {
  q.y += 0.12;
  float up = max(q.y, 0.0);
  q.x += up * up * (speed.x * 0.55 + sin(time * 2.1) * 0.05);  // the tip trails behind
  float turn = atan(q.x, q.y);
  float edge = 0.76 + 0.36 * exp(-pow(abs(turn) / 0.40, 1.35));
  edge += 0.016 * sin(turn * 2.0 + time * 2.6) + 0.012 * sin(turn * 3.0 - time * 3.4);
  edge += voice * 0.018 * sin(turn * 5.0 + time * 13.0);
  edge += 0.03 * length(speed) * sin(turn * 4.0 + time * 16.0);
  float r = length(q) / edge;
  return 1.0 - r * r;
}

void main() {
  float h = dome(p);
  float soft = 0.035;
  float inside = smoothstep(0.0, soft, h);
  if (inside <= 0.0) { gl_FragColor = vec4(0.0); return; }

  float z = sqrt(max(h, 0.0));
  float e = 0.012;
  vec2 slope = vec2(dome(p + vec2(e, 0.0)) - dome(p - vec2(e, 0.0)),
                    dome(p + vec2(0.0, e)) - dome(p - vec2(0.0, e))) / (2.0 * e);
  vec3 n = normalize(vec3(-slope * 0.5, z + 0.06));

  // Water bends light: the side facing the light is deep, and the far side glows.
  vec2 light = normalize(vec2(-0.55, 0.85));
  float across = dot(n.xy, light);
  vec3 deep = vec3(0.00, 0.20, 0.72);
  vec3 body = vec3(0.24, 0.55, 0.98);
  vec3 glow = vec3(0.78, 0.95, 1.00);
  vec3 color = mix(body, deep, smoothstep(0.05, 0.95, across) * 0.75);
  color = mix(color, glow, smoothstep(0.10, 0.85, -across) * 0.85);

  // Ripples of light moving inside.
  float bands = sin(p.x * 5.0 + n.x * 4.0 + time * 0.9) * sin(p.y * 4.0 - n.y * 5.0 - time * 0.7);
  color += 0.07 * bands * z;

  float rim = pow(1.0 - n.z, 3.0);
  color = mix(color, vec3(0.02, 0.16, 0.62), rim * 0.55);
  float edgeGlow = smoothstep(0.30, 0.12, h) * smoothstep(0.02, 0.10, h) * max(-across, 0.0);
  color += edgeGlow * 0.5;

  // Reflections: a window on the upper left, a small one opposite.
  float window_ = smoothstep(0.17, 0.12, length((n.xy - vec2(-0.40, 0.46)) * vec2(1.0, 0.72)));
  float dot_ = smoothstep(0.07, 0.03, length(n.xy - vec2(-0.16, 0.66)));
  float back = smoothstep(0.10, 0.02, length((n.xy - vec2(0.52, -0.56)) * vec2(0.8, 1.0)));
  color = mix(color, vec3(1.0), max(max(window_ * 0.92, dot_ * 0.8), back * 0.6));

  float alpha = inside * mix(0.90, 1.0, rim);
  gl_FragColor = vec4(clamp(color, 0.0, 1.0) * alpha, alpha);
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
    draw(...values) {
      if (!paint) return;
      paint(...values);
      if (!shown) onReady();
      shown = true;
    },
    stop: () => clearTimeout(timer),
  };
}

function compile(canvas) {
  const size = Math.round(108 * 1.4 * Math.min(window.devicePixelRatio || 1, 2));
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
  const speed = uniform('speed');
  const voice = uniform('voice');
  const limit = (value) => Math.max(-1, Math.min(1, value / 1400));

  return (seconds, vx, vy, loudness) => {
    gl.viewport(0, 0, size, size);
    // Kept small, since large numbers make the waves jumpy on some phones.
    gl.uniform1f(time, seconds % 628.3185);
    gl.uniform2f(speed, limit(vx), limit(vy));
    gl.uniform1f(voice, loudness);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
