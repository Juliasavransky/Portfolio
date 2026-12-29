import { type KeyboardEvent, type PointerEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import styles from './Doodle.module.css';
import { hasOption } from '@/lib/a11y';
import {
  BRUSHES,
  type Brush,
  INKS,
  type Ink,
  MIRRORS,
  type Mirror,
  PAPERS,
  type Paper,
  Pen,
  type Point,
  type Stroke,
  conjure,
  drawAsCode,
  drawStrokes,
  unitOf,
} from '@/lib/doodle';
import { useT } from '@/lib/i18n';
import { STICKERS, type StickerKind, stickerUrl } from '@/lib/stickers';

/** x and y from the middle of the paper, in units of its shorter side, like the points of a stroke. */
type Sticker = Point & { id: number; kind: StickerKind; size: number; turn: number };
/** On a phone each group of tools is folded behind a button. */
const DRAWERS = ['brush', 'mirror', 'colors', 'stickers'] as const;
type Drawer = (typeof DRAWERS)[number];
type Picture = { strokes: Stroke[]; stickers: Sticker[] };

const EMPTY: Picture = { strokes: [], stickers: [] };
const MAX_STEPS = 60;
const SHOWN_INKS = ['yellow', 'white', 'purple', 'black'] as const satisfies readonly Ink[];
const CONJURE_MS = 2600;
const KEY_STEP = 0.03;
const SAVED_WIDTH = 2000;

const isCalm = () => hasOption('still') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/** A random number around zero. */
const around = (spread: number) => (Math.random() - 0.5) * spread;
const newSeed = () => Math.floor(Math.random() * 1e9);
const clamp = (n: number, max: number) => Math.max(-max, Math.min(max, n));

/** The drawing board behind the pencil key of the home page: brushes that repeat around the middle, stickers, and a view of the picture as code. */
export default function Doodle() {
  const { play: t } = useT();
  const [picture, setPicture] = useState<Picture>(EMPTY);
  const [past, setPast] = useState<Picture[]>([]);
  const [brush, setBrush] = useState<Brush>('ink');
  const [ink, setInk] = useState<Ink>('yellow');
  const [paper, setPaper] = useState<Paper>('purple');
  const [mirror, setMirror] = useState<Mirror>(14);
  const [selected, setSelected] = useState<number | null>(null);
  const [asCode, setAsCode] = useState(false);
  const [touched, setTouched] = useState(false);
  /** The one group of tools that is open on a phone. On a wide screen all of them are always there. */
  const [drawer, setDrawer] = useState<Drawer | null>(null);
  const [message, setMessage] = useState('');
  /** Changes with the size of the paper, so the page of code is written again. */
  const [fitted, setFitted] = useState('');

  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const code = useRef<HTMLCanvasElement>(null);
  const broom = useRef<HTMLImageElement>(null);
  /** The strokes that the canvas shows now. */
  const drawn = useRef<Stroke[]>(EMPTY.strokes);
  const live = useRef<{ pen: Pen; stroke: Stroke; pointer: number | null } | null>(null);
  const finishConjuring = useRef<(() => void) | null>(null);
  const cursor = useRef<Point>({ x: 0.2, y: -0.2 });
  const nextId = useRef(1);
  const stuck = useRef<HTMLDivElement>(null);
  /** A sticker was just added and waits for the focus. */
  const fresh = useRef(false);
  /** The sticker that the arrow keys are moving. The whole way is one step back. */
  const nudged = useRef<number | null>(null);

  const size = () => ({ width: stage.current!.clientWidth, height: stage.current!.clientHeight });
  const unit = () => unitOf(size().width, size().height);

  /** Saves the present picture as a step to go back to. */
  const change = (next: Picture) => {
    nudged.current = null;
    setPast((steps) => [...steps.slice(1 - MAX_STEPS), picture]);
    setPicture(next);
  };

  // The canvas follows the picture. A line that was just drawn by hand is already there.
  useEffect(() => {
    if (drawn.current === picture.strokes) return;
    drawn.current = picture.strokes;
    const el = canvas.current!;
    drawStrokes(el.getContext('2d')!, el.width, el.height, picture.strokes);
  }, [picture.strokes]);

  useEffect(() => {
    const el = canvas.current!;
    const fit = () => {
      // Hidden, as on the home page after going back to the keyboard. The picture waits as it is.
      if (!el.clientWidth) return;
      const scale = Math.min(devicePixelRatio, 2);
      const width = Math.round(el.clientWidth * scale);
      const height = Math.round(el.clientHeight * scale);
      stage.current!.style.setProperty('--unit', `${unitOf(el.clientWidth, el.clientHeight)}px`);
      if (el.width === width && el.height === height) return;
      Object.assign(el, { width, height });
      drawStrokes(el.getContext('2d')!, width, height, drawn.current);
      setFitted(`${width} ${height}`);
    };
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => {
      observer.disconnect();
      finishConjuring.current?.();
    };
  }, []);

  // A new sticker takes the focus, so the keyboard can move it at once.
  useEffect(() => {
    if (!fresh.current) return;
    fresh.current = false;
    stuck.current!.lastElementChild?.querySelector('button')?.focus({ preventScroll: true });
  }, [picture.stickers]);

  useEffect(() => {
    if (!asCode) return;
    let stopped = false;
    const el = code.current!;
    const paint = async () => {
      const { width, height } = canvas.current!;
      const flat = await flatten(picture, paper, width, height);
      if (stopped) return;
      Object.assign(el, { width, height });
      drawAsCode(el.getContext('2d')!, flat, paper);
      if (!isCalm()) {
        el.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], {
          duration: 900,
          easing: 'cubic-bezier(0.77, 0, 0.175, 1)',
        });
      }
    };
    paint();
    return () => {
      stopped = true;
    };
  }, [asCode, paper, picture, fitted]);

  const showBroom = (point: Point | null) => {
    const el = broom.current!;
    el.hidden = !point;
    if (!point) return;
    el.style.transform = `translate(${point.x * unit()}px, ${point.y * unit()}px)`;
  };

  const newPen = (stroke: Stroke) => {
    const el = canvas.current!;
    return new Pen(el.getContext('2d')!, unitOf(el.width, el.height), { x: el.width / 2, y: el.height / 2 }, stroke);
  };

  const start = (point: Point, pointer: number | null) => {
    finishConjuring.current?.();
    const stroke: Stroke = { brush, ink, mirror, seed: newSeed(), points: [] };
    live.current = { stroke, pointer, pen: newPen(stroke) };
    setTouched(true);
    setSelected(null);
    setDrawer(null);
    go(point);
  };
  const go = (point: Point) => {
    const { stroke, pen } = live.current!;
    const last = stroke.points.at(-1);
    if (last && Math.hypot(point.x - last.x, point.y - last.y) < 0.004) return;
    stroke.points.push(point);
    pen.add(point);
  };
  const end = () => {
    if (!live.current) return;
    const { stroke } = live.current;
    live.current = null;
    const strokes = [...picture.strokes, stroke];
    drawn.current = strokes;
    change({ ...picture, strokes });
  };

  const pointOf = (event: { clientX: number; clientY: number }): Point => {
    const box = stage.current!.getBoundingClientRect();
    const u = unitOf(box.width, box.height);
    return { x: (event.clientX - box.left - box.width / 2) / u, y: (event.clientY - box.top - box.height / 2) / u };
  };

  const onDown = (event: PointerEvent<HTMLCanvasElement>) => {
    if (live.current || event.button) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    showBroom(null);
    start(pointOf(event), event.pointerId);
  };
  const onMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (live.current?.pointer !== event.pointerId) return;
    const all = event.nativeEvent.getCoalescedEvents?.() ?? [];
    (all.length ? all : [event.nativeEvent]).forEach((item) => go(pointOf(item)));
  };
  const onUp = (event: PointerEvent<HTMLCanvasElement>) => {
    if (live.current?.pointer === event.pointerId) end();
  };

  /** Moves a point by the arrow keys. Returns null for any other key. */
  const arrows = (event: KeyboardEvent, from: Point): Point | null => {
    const step = KEY_STEP * (event.shiftKey ? 4 : 1);
    const way = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (!way) return null;
    event.preventDefault();
    const { width, height } = size();
    return { x: clamp(from.x + way[0] * step, width / 2 / unit()), y: clamp(from.y + way[1] * step, height / 2 / unit()) };
  };
  const onPaperKey = (event: KeyboardEvent) => {
    const byKey = live.current?.pointer === null;
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      if (event.repeat || (live.current && !byKey)) return;
      if (byKey) end();
      else start(cursor.current, null);
      setMessage(byKey ? t.penUp : t.penDown);
      showBroom(cursor.current);
      return;
    }
    const point = arrows(event, cursor.current);
    if (!point) return;
    cursor.current = point;
    if (byKey) go(point);
    showBroom(point);
  };

  const undo = () => {
    finishConjuring.current?.();
    const last = past.at(-1);
    if (!last) return;
    nudged.current = null;
    setPicture(last);
    setPast(past.slice(0, -1));
    setSelected(null);
  };
  const clear = () => {
    finishConjuring.current?.();
    if (!picture.strokes.length && !picture.stickers.length) return;
    change(EMPTY);
    setSelected(null);
    setMessage(t.cleared);
  };

  const letBroomDraw = () => {
    if (finishConjuring.current) return;
    const { width, height } = size();
    const flower = conjure(paper, { x: width / 2 / unit(), y: height / 2 / unit() });
    // The broom replaces its own flower, and only adds to what the visitor drew.
    const kept = picture.strokes.filter((stroke) => !stroke.byBroom);
    const strokes = [...kept, ...flower];
    setTouched(true);
    setSelected(null);
    setAsCode(false);
    change({ ...picture, strokes });
    setMessage(t.conjured);
    if (isCalm()) return;

    drawn.current = strokes;
    const el = canvas.current!;
    drawStrokes(el.getContext('2d')!, el.width, el.height, kept);
    const pens = flower.map(newPen);
    const total = flower.reduce((sum, { points }) => sum + points.length, 0);
    let done = 0;
    let frame = 0;
    const draw = (until: number) => {
      let before = 0;
      flower.forEach(({ points }, i) => {
        points.forEach((point, n) => {
          if (before + n < done || before + n >= until) return;
          pens[i].add(point);
          showBroom(point);
        });
        before += points.length;
      });
      done = until;
    };
    const finish = () => {
      cancelAnimationFrame(frame);
      finishConjuring.current = null;
      draw(total);
      showBroom(null);
    };
    let began = 0;
    const tick = (now: number) => {
      const n = Math.min(1, Math.max(0, (now - (began ||= now)) / CONJURE_MS));
      draw(Math.max(done, Math.floor(total * n)));
      if (n === 1) finish();
      else frame = requestAnimationFrame(tick);
    };
    finishConjuring.current = finish;
    frame = requestAnimationFrame(tick);
  };

  const addSticker = (kind: StickerKind) => {
    setAsCode(false);
    setTouched(true);
    const { width, height } = size();
    const id = nextId.current++;
    const place = { x: around(0.6 * width) / unit(), y: around(0.6 * height) / unit() };
    const sticker: Sticker = { id, kind, ...place, size: 0.24, turn: Math.round(around(24)) };
    change({ ...picture, stickers: [...picture.stickers, sticker] });
    setSelected(id);
    fresh.current = true;
    setMessage(t.added.replace('{name}', t.kinds[kind]));
  };
  const withSticker = (id: number, part: Partial<Sticker>): Picture => ({
    ...picture,
    stickers: picture.stickers.map((item) => (item.id === id ? { ...item, ...part } : item)),
  });
  const resize = (item: Sticker, by: number) => change(withSticker(item.id, { size: Math.max(0.1, Math.min(0.8, item.size * by)) }));
  const turn = (item: Sticker) => change(withSticker(item.id, { turn: item.turn + 15 }));
  const remove = (item: Sticker) => {
    change({ ...picture, stickers: picture.stickers.filter(({ id }) => id !== item.id) });
    setSelected(null);
    setMessage(t.removed);
    canvas.current!.focus({ preventScroll: true });
  };
  const onStickerKey = (event: KeyboardEvent, item: Sticker) => {
    const point = arrows(event, item);
    if (point) {
      if (nudged.current === item.id) setPicture(withSticker(item.id, point));
      else change(withSticker(item.id, point));
      nudged.current = item.id;
    }
    if (event.key === '+' || event.key === '=') resize(item, 1.15);
    else if (event.key === '-') resize(item, 1 / 1.15);
    else if (event.code === 'KeyR' && !event.ctrlKey && !event.metaKey) turn(item);
    else if (event.key === 'Delete' || event.key === 'Backspace') remove(item);
    else if (event.key === 'Escape') setSelected(null);
  };

  /** Drags a sticker that is on the paper. The picture changes once, when it is let go. */
  const dragSticker = (event: PointerEvent<HTMLButtonElement>, item: Sticker) => {
    if (event.button) return;
    const el = event.currentTarget;
    const holder = el.parentElement!;
    const from = pointOf(event);
    let to: Point | null = null;
    el.setPointerCapture(event.pointerId);
    setSelected(item.id);
    setDrawer(null);
    const { width, height } = size();
    const move = (next: globalThis.PointerEvent) => {
      if (next.pointerId !== event.pointerId) return;
      const at = pointOf(next);
      if (!to && Math.hypot(at.x - from.x, at.y - from.y) * unit() < 4) return;
      to = { x: clamp(item.x + at.x - from.x, width / 2 / unit()), y: clamp(item.y + at.y - from.y, height / 2 / unit()) };
      holder.style.setProperty('--at-x', String(to.x));
      holder.style.setProperty('--at-y', String(to.y));
    };
    const stop = (next: globalThis.PointerEvent) => {
      if (next.pointerId !== event.pointerId) return;
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', stop);
      el.removeEventListener('pointercancel', stop);
      if (to) change(withSticker(item.id, to));
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', stop);
    el.addEventListener('pointercancel', stop);
  };

  const pickPaper = (next: Paper) => {
    setPaper(next);
    // A line in the colour of the paper would not be seen.
    if (ink === next) setInk(next === 'yellow' || next === 'white' ? 'purple' : 'yellow');
  };

  /** What each folded group is set to now. */
  const present: Record<Drawer, { name: string; picture: ReactNode }> = {
    brush: { name: t.brushes[brush], picture: <Sample brush={brush} on={drawer === 'brush'} /> },
    mirror: { name: t.mirrors[mirror], picture: <Sample brush='ink' mirror={mirror} on={drawer === 'mirror'} /> },
    colors: {
      name: `${t.ink} ${t.colors[ink]}, ${t.background} ${t.colors[paper]}`,
      picture: (
        <span className={styles.chip} style={{ background: INKS[paper] }}>
          <span style={{ background: INKS[ink] }} />
        </span>
      ),
    },
    stickers: {
      name: '',
      // eslint-disable-next-line @next/next/no-img-element
      picture: <img src={stickerUrl(picture.stickers.at(-1)?.kind ?? STICKERS[0])} alt='' draggable={false} />,
    },
  };
  const panel = (name: Drawer) => ({ id: `play-${name}-tools`, className: styles.panel, 'data-open': drawer === name });

  const save = async () => {
    finishConjuring.current?.();
    try {
      const { width, height } = size();
      const [w, h] = [SAVED_WIDTH, Math.round((SAVED_WIDTH * height) / width)];
      const result = await flatten(picture, paper, w, h);
      const ctx = result.getContext('2d')!;
      if (asCode) {
        const copy = document.createElement('canvas');
        Object.assign(copy, { width: w, height: h });
        copy.getContext('2d')!.drawImage(result, 0, 0);
        drawAsCode(ctx, copy, paper);
      }
      ctx.font = `700 ${w * 0.018}px Arial, sans-serif`;
      ctx.textAlign = 'right';
      ctx.direction = 'ltr';
      ctx.fillStyle = asCode || paper === 'purple' || paper === 'black' ? INKS.white : INKS.black;
      ctx.fillText('webwitch.click', w * 0.98, h - w * 0.02);
      const blob = await new Promise<Blob | null>((resolve) => result.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('no picture');
      const file = new File([blob], 'webwitch-drawing.png', { type: 'image/png' });
      // On a phone the share sheet is the way to the photo album.
      if (window.matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file] });
        return;
      }
      const link = document.createElement('a');
      link.href = URL.createObjectURL(file);
      link.download = file.name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
      setMessage(t.saved);
    } catch (error) {
      // Closing the share sheet is not a failure.
      if ((error as Error).name !== 'AbortError') setMessage(t.failed);
    }
  };

  return (
    <div className={styles.desk}>
      <div ref={stage} className={styles.stage} data-paper={paper} data-code={asCode}>
        <canvas
          ref={canvas}
          className={styles.paper}
          tabIndex={asCode ? -1 : 0}
          role='application'
          aria-label={t.paper}
          aria-describedby='play-keys'
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onKeyDown={onPaperKey}
          onBlur={() => {
            if (live.current?.pointer === null) end();
            if (!finishConjuring.current) showBroom(null);
          }}
        />
        {!touched && (
          <p className={styles.hint} aria-hidden='true'>
            {t.hint}
          </p>
        )}
        <div ref={stuck} className={styles.stuck} inert={asCode}>
          {picture.stickers.map((item) => (
            <div
              key={item.id}
              className={styles.sticker}
              style={{ '--at-x': item.x, '--at-y': item.y, '--size': item.size } as React.CSSProperties}
              data-selected={item.id === selected}
              data-low={item.y < 0}
            >
              <button
                type='button'
                aria-label={t.kinds[item.kind]}
                onPointerDown={(event) => dragSticker(event, item)}
                onFocus={() => setSelected(item.id)}
                onKeyDown={(event) => onStickerKey(event, item)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={stickerUrl(item.kind)} alt='' draggable={false} style={{ rotate: `${item.turn}deg` }} />
              </button>
              {item.id === selected && (
                <div className={styles.handles}>
                  <Handle label={t.bigger} onClick={() => resize(item, 1.25)} path='M5 12h14M12 5v14' />
                  <Handle label={t.smaller} onClick={() => resize(item, 0.8)} path='M5 12h14' />
                  <Handle label={t.turn} onClick={() => turn(item)} path='M18.5 8A7.5 7.5 0 1 0 19.5 13M19 3v5.5h-5.5' />
                  <Handle label={t.remove} onClick={() => remove(item)} path='M6 6l12 12M18 6L6 18' />
                </div>
              )}
            </div>
          ))}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={broom} className={styles.broom} src='/images/broom.svg' alt='' width={40} height={101} hidden />
        <canvas ref={code} className={styles.code} role='img' aria-label={t.codeView} hidden={!asCode} />
      </div>
      <div
        className={styles.tools}
        inert={asCode}
        onKeyDown={(event) => {
          if (event.key !== 'Escape' || !drawer) return;
          event.currentTarget.querySelector<HTMLElement>(`[aria-controls='play-${drawer}-tools']`)?.focus();
          setDrawer(null);
        }}
      >
        <div className={styles.drawers}>
          {DRAWERS.map((name) => (
            <button
              key={name}
              type='button'
              aria-expanded={drawer === name}
              aria-controls={`play-${name}-tools`}
              onClick={() => setDrawer(drawer === name ? null : name)}
            >
              {present[name].picture}
              <span>{t.drawers[name]}</span>
              {present[name].name && <span className='srOnly'>: {present[name].name}</span>}
            </button>
          ))}
        </div>
        <div {...panel('brush')}>
          <Group label={t.brush} name='brushes'>
            {BRUSHES.map((item) => (
              <button key={item} type='button' aria-pressed={brush === item} onClick={() => setBrush(item)}>
                <Sample brush={item} on={brush === item} />
                {t.brushes[item]}
              </button>
            ))}
          </Group>
        </div>
        <div {...panel('mirror')}>
          <Group label={t.mirror} name='mirrors'>
            {MIRRORS.map((item) => (
              <button key={item} type='button' aria-pressed={mirror === item} onClick={() => setMirror(item)}>
                <Sample brush='ink' mirror={item} on={mirror === item} />
                {t.mirrors[item]}
              </button>
            ))}
          </Group>
        </div>
        <div {...panel('colors')}>
          <div className={styles.pair}>
            <Group label={t.ink} name='dots'>
              {SHOWN_INKS.map((item) => (
                <button
                  key={item}
                  type='button'
                  aria-label={t.colors[item]}
                  aria-pressed={ink === item}
                  style={{ background: INKS[item] }}
                  onClick={() => {
                    setInk(item);
                    if (brush === 'eraser') setBrush('ink');
                  }}
                />
              ))}
            </Group>
            <Group label={t.background} name='sheets'>
              {PAPERS.map((item) => (
                <button
                  key={item}
                  type='button'
                  aria-label={t.colors[item]}
                  aria-pressed={paper === item}
                  style={{ background: INKS[item] }}
                  onClick={() => pickPaper(item)}
                />
              ))}
            </Group>
          </div>
        </div>
        <div {...panel('stickers')}>
          <Group label={t.stickers} name='sheet'>
            {STICKERS.map((kind) => (
              <button key={kind} type='button' aria-label={t.kinds[kind]} onClick={() => addSticker(kind)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={stickerUrl(kind)} alt='' draggable={false} />
              </button>
            ))}
          </Group>
        </div>
      </div>
      <div className={styles.rest}>
        <div className={styles.actions}>
          <button type='button' className='button' onClick={letBroomDraw}>
            {t.conjure}
          </button>
          <button
            type='button'
            className={styles.second}
            onClick={() => {
              finishConjuring.current?.();
              setSelected(null);
              setAsCode(!asCode);
            }}
          >
            {asCode ? t.toPicture : t.toCode}
          </button>
          <button type='button' className={styles.second} onClick={save}>
            {t.save}
          </button>
          <span className={styles.small}>
            <button type='button' onClick={undo} aria-disabled={!past.length}>
              {t.undo}
            </button>
            <button type='button' onClick={clear}>
              {t.clear}
            </button>
          </span>
        </div>
        <p className={styles.note}>{t.privacy}</p>
        <p id='play-keys' className={styles.keys}>
          {t.keys}
        </p>
        <p role='status' className='srOnly'>
          {message}
        </p>
      </div>
    </div>
  );
}

function Group({ label, name, children }: { label: string; name: string; children: ReactNode }) {
  return (
    <div role='group' aria-labelledby={`play-${name}`} className={styles.group}>
      <h2 id={`play-${name}`}>{label}</h2>
      <div className={styles[name]}>{children}</div>
    </div>
  );
}

function Handle({ label, path, onClick }: { label: string; path: string; onClick: () => void }) {
  return (
    <button type='button' aria-label={label} title={label} onClick={onClick}>
      <svg viewBox='0 0 24 24' aria-hidden='true'>
        <path d={path} />
      </svg>
    </button>
  );
}

/** A real line of the brush, so the button shows what it does. */
function Sample({ brush, mirror, on }: { brush: Brush; mirror?: Mirror; on: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext('2d')!;
    ctx.clearRect(0, 0, el.width, el.height);
    const ink: Ink = on ? 'black' : 'white';
    const center = { x: el.width / 2, y: el.height / 2 };
    if (mirror) {
      const pen = new Pen(ctx, el.height * 1.05, center, { brush, ink, mirror, seed: 1 });
      // One petal, open on one side, so every repeat adds something.
      for (let i = 0; i <= 24; i++) {
        const n = i / 24;
        const r = 0.08 + 0.36 * Math.sin(n * Math.PI * 0.8);
        pen.add({ x: Math.sin(n * 1.1) * r, y: -Math.cos(n * 1.1) * r });
      }
      return;
    }
    if (brush === 'eraser') {
      ctx.fillStyle = INKS[ink];
      ctx.fillRect(el.width * 0.12, el.height * 0.22, el.width * 0.76, el.height * 0.56);
    }
    const scale = el.height * (brush === 'eraser' ? 4 : 5.5);
    const pen = new Pen(ctx, scale, center, { brush, ink, mirror: 1, seed: 7 });
    const half = (el.width / scale) * (brush === 'eraser' ? 0.3 : 0.4);
    for (let i = 0; i <= 30; i++) pen.add({ x: (i / 15 - 1) * half, y: Math.sin((i / 15) * Math.PI) * 0.035 });
  }, [brush, mirror, on]);
  return <canvas ref={canvas} width={mirror ? 112 : 144} height={mirror ? 112 : 72} aria-hidden='true' />;
}

const images = new Map<StickerKind, Promise<HTMLImageElement>>();
const load = (kind: StickerKind) => {
  if (!images.has(kind)) {
    const image = new Image();
    image.src = stickerUrl(kind);
    images.set(
      kind,
      image.decode().then(() => image),
    );
  }
  return images.get(kind)!;
};

/** Paper, strokes and stickers in one canvas. */
async function flatten({ strokes, stickers }: Picture, paper: Paper, width: number, height: number) {
  const [lines, result] = [document.createElement('canvas'), document.createElement('canvas')];
  for (const el of [lines, result]) Object.assign(el, { width, height });
  // The eraser clears what is under it, so the lines get a layer of their own.
  drawStrokes(lines.getContext('2d')!, width, height, strokes);
  const ctx = result.getContext('2d')!;
  ctx.fillStyle = INKS[paper];
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(lines, 0, 0);
  const u = unitOf(width, height);
  for (const { kind, x, y, size, turn } of stickers) {
    const image = await load(kind);
    ctx.save();
    ctx.translate(width / 2 + x * u, height / 2 + y * u);
    ctx.rotate((turn * Math.PI) / 180);
    ctx.drawImage(image, (-size * u) / 2, (-size * u) / 2, size * u, size * u);
    ctx.restore();
  }
  return result;
}
