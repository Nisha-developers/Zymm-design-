import { useCallback, useEffect, useMemo, useRef } from "react";
import Reveal from "./Reveal";
import image from '../../assets/vicky-hladynets-C8Ta0gwPbQg-unsplash (1).jpg'
// drop your real photos in here: { src: "/images/team-1.jpg", alt: "..." }
const PLACEHOLDERS = Array.from({ length: 8 }, (_, i) => ({ src: image, alt: `Team photo ${i + 1}` }));

/**
 * speed    – px per second the photos travel (higher = faster)
 * autoPlay – set false to make it manual only
 */
export default function JoinTheMakers({ photos = PLACEHOLDERS, autoPlay = true, speed = 45 }) {
  const n = photos.length;
  // 3 identical sets; we always live in the middle one so the ring never ends
  const items = useMemo(() => [...photos, ...photos, ...photos], [photos]);

  const scrollerRef = useRef(null);
  const cardRefs = useRef([]);
  const metrics = useRef({ startLeft: 0, setWidth: 0 }); // scroll position of card n (centered) + width of one set
  const pos = useRef(0); // our own float scroll position (browsers round scrollLeft)
  const paused = useRef(false);
  const touching = useRef(false);
  const settleTimer = useRef(null);
  const drag = useRef({ active: false, startX: 0, startLeft: 0 });

  /* ---- measuring ---- */
  const measure = useCallback(() => {
    const el = scrollerRef.current;
    const cards = cardRefs.current;
    if (!el || !cards[n]) return;
    metrics.current = {
      startLeft: cards[n].offsetLeft + cards[n].offsetWidth / 2 - el.clientWidth / 2,
      setWidth: cards[n].offsetLeft - cards[0].offsetLeft,
    };
  }, [n]);

  /* ---- 3D effect: cards near the center stay flat, outer cards tilt + shrink ---- */
  const update = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;

    cardRefs.current.forEach((card) => {
      if (!card) return;
      const mid = card.offsetLeft + card.offsetWidth / 2;
      const offset = (mid - center) / card.offsetWidth;
      const a = Math.min(Math.max(Math.abs(offset) - 0.6, 0), 1);
      card.style.transform = `rotateY(${Math.sign(offset) * a * 38}deg) scale(${1 - a * 0.1})`;
    });
  }, []);

  /* ---- keep the position inside the middle set (identical cards -> invisible jump) ---- */
  const wrap = useCallback(() => {
    const el = scrollerRef.current;
    const { startLeft, setWidth } = metrics.current;
    if (!el || !setWidth) return;

    let left = el.scrollLeft;
    if (left >= startLeft + setWidth) left -= setWidth;
    else if (left < startLeft) left += setWidth;

    if (left !== el.scrollLeft) el.scrollLeft = left;
    pos.current = left;
    update();
  }, [update]);

  /* after the user lets go and the scrolling has stopped -> loop-fix, then carry on moving */
  const settle = useCallback(() => {
    if (touching.current || drag.current.active) return;
    wrap();
    paused.current = false;
  }, [wrap]);

  const scheduleSettle = (ms) => {
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(settle, ms);
  };

  /* ---- mount: start centered on the first card of the middle set ---- */
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    measure();
    el.scrollLeft = metrics.current.startLeft;
    pos.current = metrics.current.startLeft;
    update();
  }, [measure, update]);

  /* ---- scroll + resize ---- */
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
      if (paused.current) scheduleSettle(180); // user is scrolling: wait for them to stop
    };
    const onResize = () => {
      measure();
      wrap();
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(settleTimer.current);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [update, measure, wrap]);

  /* ---- continuous movement: glides forever, never steps, never rewinds ---- */
  useEffect(() => {
    if (!autoPlay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min(now - last, 64) / 1000; // clamp so a background tab doesn't cause a leap
      last = now;

      const el = scrollerRef.current;
      const { startLeft, setWidth } = metrics.current;
      if (el && setWidth && !paused.current) {
        pos.current += speed * dt;
        if (pos.current >= startLeft + setWidth) pos.current -= setWidth;
        el.scrollLeft = pos.current;
        update();
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [autoPlay, speed, update]);

  /* ---- touch + mouse drag: free movement, then it picks up again where you left it ---- */
  const onTouchStart = () => {
    touching.current = true;
    paused.current = true;
    clearTimeout(settleTimer.current);
  };
  const onTouchEnd = () => {
    touching.current = false;
    scheduleSettle(600); // covers taps and lets a fling finish
  };

  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = scrollerRef.current;
    drag.current = { active: true, startX: e.clientX, startLeft: el.scrollLeft };
    paused.current = true;
    clearTimeout(settleTimer.current);
    el.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!drag.current.active) return;
    scrollerRef.current.scrollLeft = drag.current.startLeft - (e.clientX - drag.current.startX);
  };
  const endDrag = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    scheduleSettle(400);
  };

  return (
    <section id="join-the-makers" className="w-full overflow-hidden bg-white pb-16 pt-4 md:pb-24 md:pt-8">
      {/* copy: this block's width is also the carousel's width */}
      <div className="mx-auto max-w-[1000px] px-5 text-center md:px-6">
        <Reveal
          as="h2"
          className="text-[40px] font-bold leading-none tracking-tight text-[#0d0c22] md:text-[64px]"
        >
          Join the Makers
        </Reveal>

        <Reveal as="p" className="mt-6 text-base leading-[1.35] text-[#0d0c22] md:mt-7 md:text-[17px]">
          Dribbble is the world’s leading platform for discovering top designers, their work, and the services they
          offer. To support that mission, we’ve built a fully remote team because we believe the best collaboration
          is rooted in connection, not location. When people feel comfortable, focused, and inspired, great work
          follows.
        </Reveal>
      </div>

      {/* carousel: exactly as wide as the copy above */}
      <Reveal className="mx-auto mt-10 max-w-[1000px] px-5 md:mt-16 md:px-6">
        <div
          ref={scrollerRef}
          role="region"
          aria-label="Photos of the Dribbble team"
          tabIndex={0}
          style={{ perspective: "1200px" }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="relative flex w-full cursor-grab select-none items-center gap-5 overflow-x-auto overscroll-x-contain py-6 active:cursor-grabbing md:gap-10 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
        >
          {items.map((photo, i) => (
            <div
              key={i}
              ref={(el) => (cardRefs.current[i] = el)}
              aria-hidden={i < n || i >= 2 * n}
              className="aspect-[3/4] w-[60vw] shrink-0 overflow-hidden rounded-3xl bg-gradient-to-br from-neutral-200 to-neutral-300 will-change-transform md:w-[260px]"
            >
              {photo.src && (
                <img src={photo.src} alt={photo.alt} draggable={false} className="h-full w-full object-cover" />
              )}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
