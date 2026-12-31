import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { stops, projectLines } from '../data/guide';
import voice from '../data/guideVoice.json';
import { createDrop } from '../lib/drop';
import { glass } from '../lib/glass';
import { DropBody, DropEyes } from './DropBody';
import './Guide.css';

// Pika, a drop of water that hops down the page with the visitor and explains it.
// Browsers only play sound after a click, so Pika asks first. Until then, and with
// sound off, the same lines run as captions. With sound on, captions are off until the
// visitor turns them on with the CC button.

const HIDDEN_KEY = 'pika-hidden';
const CAPTIONS_KEY = 'pika-captions';
const ASK = 'Oh, hi! Shall I show you around?';
const recording = (id) => `guide/${voice[id].file}`;

// Storage can be blocked. Pika then simply forgets the choice on the next visit.
const remembers = (key) => {
  try {
    return localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
};
const remember = (key, on) => {
  try {
    if (on) localStorage.setItem(key, '1');
    else localStorage.removeItem(key);
  } catch {
    // See above
  }
};

// An element's background as [red, green, blue] from 0 to 1, or white if it has none.
function colorOf(element) {
  const [r, g, b, a = 1] = getComputedStyle(element).backgroundColor.match(/[\d.]+/g)?.map(Number) ?? [];
  return b === undefined || a === 0 ? [1, 1, 1] : [r / 255, g / 255, b / 255];
}

const clamp = (value, low, high) => Math.min(Math.max(value, low), Math.max(low, high));

export default function Guide() {
  const [mode, setMode] = useState(() => (remembers(HIDDEN_KEY) ? 'hidden' : 'ask')); // ask, sound, quiet, hidden
  const [caption, setCaption] = useState(null);
  const [captionsOn, setCaptionsOn] = useState(() => remembers(CAPTIONS_KEY)); // while sound is on
  const [slot, setSlot] = useState(null);
  const pikaRef = useRef(null);
  const canvasRef = useRef(null);
  const mouthRef = useRef(null);
  const eyesRef = useRef(null);
  const bubbleRef = useRef(null);
  const modeRef = useRef(mode);
  const apiRef = useRef({});
  modeRef.current = mode;

  const shown = mode !== 'hidden';

  useEffect(() => setSlot(document.getElementById('guide-control')), []);

  useEffect(() => {
    if (!shown) return undefined;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pika = pikaRef.current;
    const drop = createDrop(canvasRef.current, () => pika.classList.add('pika--water'));
    const audio = apiRef.current.audio ?? new Audio();
    apiRef.current.audio = audio;

    const said = new Set();
    let stop = null;
    let anchor = null; // { side, along, element }
    let line = null; // the line being said: { id, words, seconds, startedAt, project }
    let lastScroll = 0;
    let lastLineEnd = 0;
    let captionTimer = 0;

    // Motion
    const spot = { x: window.innerWidth * 0.5, y: -120, vx: 0, vy: 0, size: 60 };
    // Take over from the drop that came with the page, in the same place.
    const early = document.querySelector('.early-drop')?.getBoundingClientRect();
    if (early?.width && early.bottom > 0) {
      spot.x = early.left + early.width / 2;
      spot.y = early.top + early.height / 2;
      spot.size = early.width;
    }
    document.documentElement.classList.add('no-early-drop');
    let hop = null; // { from, start, time, height }
    let squash = 0;
    let squashSpeed = 0;
    let tip = 0; // how far the tip trails behind, on a spring of its own
    let tipSpeed = 0;
    let ripple = 0;
    let air = 0;
    let ground = [1, 1, 1]; // color under Pika, which shows through the water
    let groundTarget = ground;
    let mouth = 0;
    let pointer = null;
    let nextBlink = 2000;
    let frame = 0;
    let before = performance.now();

    // Below this width the captions sit at the bottom of the screen (see Guide.css).
    const docked = () => window.innerWidth < 1200;

    const perch = () => {
      const big = line ? 1 : 0.8;
      const size = (window.innerWidth < 720 ? 64 : 108) * big;
      const half = size / 2;
      let x = window.innerWidth * 0.8;
      let y = window.innerHeight * 0.5;
      const box = anchor?.element?.isConnected && anchor.element.getBoundingClientRect();
      if (box) {
        if (anchor.side === 'right') {
          // In the middle of the margin, with the caption underneath. Tablets have no
          // margin, so there Pika sits under the dates on the left.
          const tablet = docked() && window.innerWidth >= 720;
          x = docked() ? box.right + half : (box.right + window.innerWidth) / 2;
          if (tablet) x = box.left + half;
          y = box.top + half + (tablet ? 96 : 12);
        } else if (anchor.side === 'beside') {
          x = box.right + half + 12;
          y = box.top + box.height / 2;
        } else {
          x = box.left + box.width * (docked() ? 0.95 : anchor.along ?? 0.78);
          y = box.top - half + size * (anchor.side === 'top' ? 0.16 : -0.04);
        }
      }
      // Stay in view while the page scrolls past: next to the menu, where no text is
      // covered, and above the captions.
      const menu = document.getElementById('guide-control')?.parentElement.getBoundingClientRect();
      if (menu && y < half + 62) x = Math.max(x, menu.right + half + 10);
      const bottom = window.innerHeight - half - (docked() ? 130 : 12);
      return {
        x: clamp(x, half + 8, window.innerWidth - half - 8),
        y: clamp(y, half + 6, bottom),
        size,
      };
    };

    const splash = () => {
      if (calm) return;
      for (let i = 0; i < 6; i += 1) {
        const bead = document.createElement('i');
        bead.className = 'pika-bead';
        document.body.append(bead);
        const side = i % 2 ? 1 : -1;
        const x = spot.x + side * spot.size * 0.25;
        const y = spot.y + spot.size * 0.4;
        const reach = side * (14 + Math.random() * 34);
        const rise = 16 + Math.random() * 26;
        const scale = 0.5 + Math.random() * 0.7;
        bead.animate(
          [
            { transform: `translate(${x}px, ${y}px) scale(${scale})`, opacity: 0.9 },
            { transform: `translate(${x + reach * 0.6}px, ${y - rise}px) scale(${scale})`, opacity: 0.9, offset: 0.45 },
            { transform: `translate(${x + reach}px, ${y + 6}px) scale(0)`, opacity: 0 },
          ],
          { duration: 420 + Math.random() * 160, easing: 'ease-out' }
        ).onfinish = () => bead.remove();
      }
    };

    // A short rising "plip" when Pika lands.
    const plip = () => {
      const context = apiRef.current.context;
      if (modeRef.current !== 'sound' || context?.state !== 'running') return;
      const now = context.currentTime;
      const tone = context.createOscillator();
      const volume = context.createGain();
      tone.frequency.setValueAtTime(420, now);
      tone.frequency.exponentialRampToValueAtTime(1250, now + 0.07);
      volume.gain.setValueAtTime(0.05, now);
      volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      tone.connect(volume).connect(context.destination);
      tone.start(now);
      tone.stop(now + 0.13);
    };

    const goTo = ({ at: selector, side, along }) => {
      const element = document.querySelector(selector);
      if (!element) return;
      if (anchor?.element === element && anchor.side === side) return;
      anchor = { side, along, element };
      groundTarget = side === 'top' ? colorOf(element) : [1, 1, 1];
      const target = perch();
      const distance = Math.hypot(target.x - spot.x, target.y - spot.y);
      if (calm || distance < 24) return;
      hop = {
        from: { x: spot.x, y: spot.y },
        start: performance.now(),
        time: clamp(380 + distance * 0.45, 420, 820),
        height: clamp(distance * 0.28, 46, 170),
      };
      squashSpeed -= 5;
    };

    const silence = () => {
      audio.onended = null;
      audio.pause();
      line = null;
    };

    const finish = () => {
      if (line) said.add(line.id);
      bubbleRef.current?.querySelectorAll('[data-line] span').forEach((span) => span.classList.add('is-said'));
      silence();
      lastLineEnd = performance.now();
      clearTimeout(captionTimer);
      captionTimer = setTimeout(() => setCaption(null), 2600);
    };

    const say = (next, project) => {
      silence();
      clearTimeout(captionTimer);
      const current = { id: next.id, seconds: voice[next.id].seconds, startedAt: performance.now(), project, at: next.at, beside: currentProject() };
      line = current;
      setCaption({ id: next.id, words: next.text.split(' ') });
      goTo(next);
      if (modeRef.current !== 'sound') return;
      current.withAudio = true;
      audio.src = recording(next.id);
      audio.onended = () => line === current && finish();
      audio.play().catch(() => {
        // Blocked or missing: carry on as captions, also when they are switched off.
        if (line === current) {
          setCaption((shownNow) => shownNow && { ...shownNow, needed: true });
          current.withAudio = false;
          current.startedAt = performance.now();
        }
      });
    };

    const visible = (selector) => {
      const box = document.querySelector(selector)?.getBoundingClientRect();
      if (!box) return false;
      const middle = box.top + Math.min(box.height, window.innerHeight) / 2;
      return middle > 60 && middle < window.innerHeight * 0.95;
    };

    const currentProject = () => document.querySelector('.slide--current')?.id;

    // Beside the arrows once the picture has scrolled away.
    const carouselPlace = () => {
      const place = stops.find(({ section }) => section === '.carousel').lines[0];
      const top = document.querySelector(place.at)?.getBoundingClientRect().top ?? 0;
      return top > 40 ? place : { at: '.carousel__controls button:last-child', side: 'beside' };
    };

    const progress = () => {
      if (!line) return 0;
      return (line.withAudio ? audio.currentTime : (performance.now() - line.startedAt) / 1000) / line.seconds;
    };

    // Marks the words said so far, by the clock of the recording itself.
    const followWords = () => {
      const spans = bubbleRef.current?.querySelectorAll('[data-line] span');
      if (!spans?.length || spans[0].parentElement.dataset.line !== line?.id) return;
      const now = progress() * line.seconds + 0.06;
      voice[line.id].words.forEach((start, i) => spans[i]?.classList.toggle('is-said', start <= now));
    };

    // Decides where Pika should be and what to say next. Runs a few times a second.
    const think = () => {
      if (document.hidden) return;
      const now = performance.now();
      const settled = now - lastScroll > 320;

      const level = window.innerHeight * 0.6;
      const found = stops.find(({ section }) => {
        const box = document.querySelector(section)?.getBoundingClientRect();
        return box && box.top <= level && box.bottom > level;
      });
      if (found && found !== stop) {
        stop = found;
        if (line) silence();
        setCaption(null);
        const first = stop.lines.find(({ at }) => visible(at)) ?? stop.lines[0];
        goTo(first);
        if (modeRef.current === 'ask' && stop !== stops[0]) setMode('quiet');
      }
      if (!stop || modeRef.current === 'ask') return;

      const inCarousel = stop.section === '.carousel';
      if (inCarousel) goTo(carouselPlace());
      if (line) {
        // In the carousel, a swipe ends the line, so the words belong to the project in view.
        const swiped = inCarousel && line.beside !== currentProject();
        const passed = swiped || !visible(line.project ? carouselPlace().at : line.at);
        if (passed && settled) {
          if (swiped && !line.project) said.add(line.id);
          silence();
          setCaption(null);
        } else if (!line.withAudio && progress() >= 1) finish();
        return;
      }
      if (!settled || hop || now - lastLineEnd < 450) return;
      // Nobody wants to be talked over while writing a message.
      if (document.activeElement?.closest('form')) return;

      const next = stop.lines.find(({ id, at }) => !said.has(id) && visible(at));
      if (next) {
        say(next);
        return;
      }
      if (inCarousel) {
        const project = projectLines[currentProject()];
        const place = carouselPlace();
        if (project && !said.has(project.id) && visible(place.at)) {
          say({ ...place, ...project }, currentProject());
        }
      }
    };

    const place = () => {
      const face = pointer && !hop && Math.hypot(pointer.x - spot.x, pointer.y - spot.y) < 700 ? pointer : null;
      const look = face
        ? { x: clamp((face.x - spot.x) / 160, -1, 1), y: clamp((face.y - spot.y) / 160, -1, 1) }
        : { x: clamp(spot.vx / 500, -1, 1), y: clamp(spot.vy / 500, -1, 1) };
      const lean = calm ? 0 : clamp(spot.vx / 60, -16, 16);
      const pull = calm ? 0 : clamp(Math.hypot(spot.vx, spot.vy) / 5200, 0, 0.16);
      const tall = 1 + pull - squash;
      pika.style.width = `${spot.size}px`;
      pika.style.transform = `translate(${spot.x}px, ${spot.y}px) translate(-50%, -50%) translateY(${squash * spot.size * 0.4}px) rotate(${lean}deg) scale(${1 / tall}, ${tall})`;
      eyesRef.current.setAttribute('transform', `translate(${look.x * 4} ${look.y * 3})`);
      mouthRef.current.setAttribute('ry', (1.6 + mouth * 7).toFixed(2));
      mouthRef.current.setAttribute('rx', (6.5 - mouth * 1.2).toFixed(2));

      const bubble = bubbleRef.current;
      if (!bubble) return;
      if (docked()) {
        bubble.style.transform = '';
        bubble.style.maxWidth = '';
        return;
      }
      const gap = spot.size * 0.5 + 10;
      let x;
      let y;
      if (anchor?.side === 'right') {
        const room = 2 * (window.innerWidth - spot.x) - 24;
        bubble.style.maxWidth = `${clamp(room, 160, 290)}px`;
        x = clamp(spot.x - bubble.offsetWidth / 2, 12, window.innerWidth - bubble.offsetWidth - 12);
        y = spot.y + gap;
      } else {
        // Beside Pika, and never lower than Pika's feet.
        const room = window.innerWidth - 12 - spot.x - gap;
        const right = room >= 220;
        bubble.style.maxWidth = `${right ? Math.min(room, 290) : 290}px`;
        x = right ? spot.x + gap : spot.x - gap - bubble.offsetWidth;
        y = spot.y + spot.size * 0.34 - bubble.offsetHeight;
      }
      y = clamp(y, 12, window.innerHeight - bubble.offsetHeight - 12);
      bubble.style.transform = `translate(${x}px, ${y}px)`;
    };

    const move = (now) => {
      frame = requestAnimationFrame(move);
      const step = Math.min((now - before) / 1000, 0.05);
      before = now;
      const target = perch();
      const last = { x: spot.x, y: spot.y };

      spot.size += (target.size - spot.size) * Math.min(1, step * 9);
      if (calm) {
        spot.x = target.x;
        spot.y = target.y;
      } else if (hop) {
        const t = Math.min((now - hop.start) / hop.time, 1);
        const eased = t * t * (3 - 2 * t);
        spot.x = hop.from.x + (target.x - hop.from.x) * eased;
        spot.y = hop.from.y + (target.y - hop.from.y) * eased - Math.sin(Math.PI * t) * hop.height;
        if (t === 1) {
          hop = null;
          squashSpeed += 7;
          ripple = 1;
          splash();
          plip();
        }
      } else {
        // Follows the page closely, with a little give.
        const ease = 1 - Math.exp(-step * 16);
        spot.x += (target.x - spot.x) * ease;
        spot.y += (target.y - spot.y) * ease;
      }
      if (step > 0) {
        spot.vx += ((spot.x - last.x) / step - spot.vx) * 0.3;
        spot.vy += ((spot.y - last.y) / step - spot.vy) * 0.3;
      }

      // The body is a spring: it flattens on landing and wobbles back.
      squashSpeed += (-squash * 260 - squashSpeed * 11) * step;
      squash = clamp(squash + squashSpeed * step, -0.28, 0.3);

      let open = 0;
      if (line) {
        const levels = voice[line.id].loudness;
        open = Number(levels[Math.floor(progress() * levels.length)] ?? 0) / 9;
      }
      if (line) followWords();
      mouth += (open - mouth) * Math.min(1, step * 22);

      if (now > nextBlink) {
        pika.classList.add('pika--blink');
        setTimeout(() => pika.classList.remove('pika--blink'), 130);
        nextBlink = now + 2200 + Math.random() * 3200;
      }
      // The tip swings after the body and overshoots when Pika stops.
      const pulled = clamp(spot.vx / 2600, -0.42, 0.42);
      tipSpeed += ((pulled - tip) * 190 - tipSpeed * 9) * step;
      tip = clamp(tip + tipSpeed * step, -0.5, 0.5);
      const speed = Math.min(Math.hypot(spot.vx, spot.vy) / 2200, 0.6);
      ripple = Math.max(ripple * Math.exp(-step * 3.2), speed);
      air += ((hop ? 1 : 0) - air) * Math.min(1, step * 14);
      ground = ground.map((value, i) => value + (groundTarget[i] - value) * Math.min(1, step * 8));
      drop.draw(
        calm
          ? { seconds: 0, tip: 0, ripple: 0, voice: 0, air: 0, ground }
          : { seconds: now / 1000, tip, ripple, voice: mouth, air, ground }
      );
      place();
    };

    const onScroll = () => {
      lastScroll = performance.now();
    };
    const onPointer = (event) => {
      pointer = event.pointerType === 'mouse' ? { x: event.clientX, y: event.clientY } : null;
    };
    const onVisibility = () => {
      if (!line?.withAudio) return;
      if (document.hidden) audio.pause();
      else audio.play().catch(finish);
    };

    apiRef.current.restart = () => {
      silence();
      stop?.lines.forEach(({ id }) => said.delete(id));
      const project = projectLines[currentProject()];
      if (stop?.section === '.carousel' && project) said.delete(project.id);
      lastLineEnd = 0;
      squashSpeed -= 6;
    };
    apiRef.current.toSound = () => {
      // Say the current line again from the start, this time out loud.
      silence();
      lastLineEnd = 0;
    };
    apiRef.current.toQuiet = () => {
      if (!line?.withAudio) return;
      line.startedAt = performance.now() - audio.currentTime * 1000;
      line.withAudio = false;
      audio.onended = null;
      audio.pause();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    place();
    think();
    const thinking = setInterval(think, 120);
    frame = requestAnimationFrame(move);

    return () => {
      silence();
      drop.stop();
      clearTimeout(captionTimer);
      clearInterval(thinking);
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [shown]);

  const soundOn = () => {
    // Both must be started inside the click for browsers to allow sound later.
    const api = apiRef.current;
    const Context = window.AudioContext ?? window.webkitAudioContext;
    if (Context) {
      api.context ??= new Context();
      api.context.resume();
    }
    api.audio ??= new Audio();
    setMode('sound');
    modeRef.current = 'sound';
    remember(HIDDEN_KEY, false);
    if (shown) api.toSound();
  };
  const soundOff = () => {
    setMode('quiet');
    apiRef.current.toQuiet();
  };
  const toggleCaptions = () => {
    setCaptionsOn(!captionsOn);
    remember(CAPTIONS_KEY, !captionsOn);
  };
  const hide = () => {
    setCaption(null);
    setMode('hidden');
    remember(HIDDEN_KEY, true);
  };

  const control = slot &&
    createPortal(
      <>
        <button
          type="button"
          ref={glass}
          className="glass nav__pill nav__home"
          aria-label={mode === 'sound' ? 'Turn the guide’s voice off' : 'Turn the guide’s voice on'}
          onClick={mode === 'sound' ? soundOff : soundOn}
        >
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
            <path d="M3.5 7.8v4.4h2.7l3.8 3.1V4.7L6.2 7.8z" />
            <path d={mode === 'sound' ? 'M12.8 7.6a3.4 3.4 0 0 1 0 4.8M15 5.5a6.4 6.4 0 0 1 0 9' : 'm13 8 4 4m0-4-4 4'} />
          </svg>
        </button>
        {mode === 'sound' && (
          <button
            ref={glass}
            type="button"
            className="glass nav__pill nav__home nav__captions"
            aria-label="Captions"
            aria-pressed={captionsOn}
            onClick={toggleCaptions}
          >
            CC
          </button>
        )}
      </>,
      slot
    );

  if (!shown) return control;

  return (
    <>
      {control}
      <button
        ref={pikaRef}
        type="button"
        className="pika"
        aria-label="Pika, the guide. Explain this part again"
        onClick={() => (mode === 'ask' ? soundOn() : apiRef.current.restart())}
      >
        <canvas ref={canvasRef} />
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <DropBody />
          <g ref={eyesRef}>
            <g className="pika__eyes">
              <DropEyes />
            </g>
            <ellipse ref={mouthRef} cx="50" cy="70" rx="6.5" ry="1.6" />
          </g>
        </svg>
      </button>

      {(mode === 'ask' || (caption && (mode === 'quiet' || captionsOn || caption.needed))) && (
        <div
          ref={(bubble) => {
            bubbleRef.current = bubble;
            glass(bubble);
          }}
          className={`glass glass--thick bubble ${mode === 'ask' ? 'bubble--ask' : ''}`}>
          {mode === 'ask' ? (
            <>
              <p>{ASK}</p>
              <div className="bubble__choices">
                <button type="button" className="pill" onClick={soundOn}>Sound on</button>
                <button type="button" className="bubble__quiet" onClick={() => setMode('quiet')}>
                  Just captions
                </button>
              </div>
            </>
          ) : (
            // The captions repeat what the page says, so screen readers skip them.
            <p key={caption.id} data-line={caption.id} aria-hidden="true">
              {caption.words.map((word, i) => (
                <span key={i}>{word} </span>
              ))}
            </p>
          )}
          <button type="button" className="bubble__close" aria-label="Hide the guide" onClick={hide}>
            ×
          </button>
        </div>
      )}
    </>
  );
}
