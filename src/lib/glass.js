// Bends what is behind an element at its edges, like a thick piece of glass.
// Use it as a ref on an element with the class `glass`: <a ref={glass} className="glass">.
//
// Only Chromium browsers can bend the page behind an element. Others keep the frosted
// glass from styles/glass.css.

const SVG = 'http://www.w3.org/2000/svg';
const EDGE = 16; // width of the bent edge
const BEND = 22; // how far the outermost pixels are moved

const canBend = () => navigator.userAgentData?.brands.some(({ brand }) => brand === 'Chromium') ?? false;

let holder = null;
let observer = null;

export function glass(element) {
  if (!element || !canBend()) return;
  observer ??= new ResizeObserver((entries) => entries.forEach(({ target }) => bend(target)));
  observer.observe(element);
}

function bend(element) {
  const width = element.offsetWidth;
  const height = element.offsetHeight;
  if (!width || !height) return;
  const radius = Math.min(parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0, width / 2, height / 2);
  const id = `glass-${width}-${height}-${Math.round(radius)}`;
  if (!document.getElementById(id)) addFilter(id, width, height, radius);
  element.style.backdropFilter = `url(#${id}) saturate(1.5)`;
}

// A picture that says where each pixel should look: red is left and right, green is up
// and down, and the middle value means straight ahead.
function map(width, height, radius) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  const image = context.createImageData(width, height);
  const edge = Math.min(EDGE, height / 2);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const px = x + 0.5 - width / 2;
      const py = y + 0.5 - height / 2;
      const qx = Math.abs(px) - width / 2 + radius;
      const qy = Math.abs(py) - height / 2 + radius;
      const corner = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
      const inside = radius - corner - Math.min(Math.max(qx, qy), 0);
      const amount = Math.max(0, 1 - inside / edge) ** 2;
      let nx = 0;
      let ny = 0;
      if (corner > 0) {
        nx = Math.max(qx, 0) / corner;
        ny = Math.max(qy, 0) / corner;
      } else if (qx > qy) nx = 1;
      else ny = 1;
      const i = (y * width + x) * 4;
      image.data[i] = 128 - Math.sign(px) * nx * amount * 127;
      image.data[i + 1] = 128 - Math.sign(py) * ny * amount * 127;
      image.data[i + 2] = 128;
      image.data[i + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

function addFilter(id, width, height, radius) {
  if (!holder) {
    holder = document.createElementNS(SVG, 'svg');
    holder.setAttribute('aria-hidden', 'true');
    holder.style.cssText = 'position:absolute;width:0;height:0';
    document.body.append(holder);
  }
  // Red, green and blue bend by different amounts, which gives the edge its faint colors.
  const channel = (name, scale, row) => `
    <feDisplacementMap in="soft" in2="map" scale="${scale}" xChannelSelector="R" yChannelSelector="G" />
    <feColorMatrix values="${row}" result="${name}" />`;
  const filter = document.createElementNS(SVG, 'filter');
  filter.id = id;
  for (const [name, value] of Object.entries({
    x: 0, y: 0, width, height, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse',
    'color-interpolation-filters': 'sRGB',
  })) filter.setAttribute(name, value);
  filter.innerHTML = `
    <feImage href="${map(width, height, radius)}" x="0" y="0" width="${width}" height="${height}" result="map" />
    <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="soft" />
    ${channel('red', BEND * 2, '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0')}
    ${channel('green', BEND * 2.2, '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0')}
    ${channel('blue', BEND * 2.4, '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0')}
    <feBlend in="red" in2="green" mode="screen" result="two" />
    <feBlend in="two" in2="blue" mode="screen" />`;
  holder.append(filter);
}
