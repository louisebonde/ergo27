// components/Kort/kort.js
"use client";
import { useEffect, useRef, useState } from "react";
import "./map.css";

const MAX_ZOOM = 6;
const MOBILE_START_ZOOM = 2.5;
const START_CENTER = { x: 0.5, y: 0.5 };

export default function Kort({ activeRoom }) {
  const wrapRef = useRef(null);
  const base = useRef(null); // kortets oprindelige viewBox
  const view = useRef(null); // det, der vises lige nu
  const start = useRef(null); // startvisningen
  const [loaded, setLoaded] = useState(false);

  const getSvg = () => wrapRef.current.querySelector("svg");
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  // Containerens proportioner og zoomgrænser
  function limits() {
    const rect = wrapRef.current.getBoundingClientRect();
    const r = rect.width / rect.height;
    const b = base.current;
    const fitW = Math.max(b.w, b.h * r); // bredden, hvor hele kortet er synligt
    return { r, fitW, minW: fitW / MAX_ZOOM };
  }

  // Visning med hele kortet
  function fitView() {
    return { x: base.current.x, y: base.current.y, w: limits().fitW };
  }

  // Sætter viewBox. Højden udregnes altid ud fra containerens proportioner
  function apply(v) {
    const b = base.current;
    const { r, fitW, minW } = limits();
    const w = clamp(v.w, minW, fitW);
    const h = w / r;
    // Er vinduet større end kortet, centreres kortet. Ellers holdes det inden for kanten
    const x = w >= b.w ? b.x + (b.w - w) / 2 : clamp(v.x, b.x, b.x + b.w - w);
    const y = h >= b.h ? b.y + (b.h - h) / 2 : clamp(v.y, b.y, b.y + b.h - h);
    view.current = { x, y, w, h };
    getSvg().setAttribute("viewBox", `${x} ${y} ${w} ${h}`);
  }

  function zoomAt(px, py, factor) {
    const rect = wrapRef.current.getBoundingClientRect();
    const v = view.current;
    const { fitW, minW } = limits();
    const f = clamp(v.w * factor, minW, fitW) / v.w;
    const sx = v.x + (px / rect.width) * v.w;
    const sy = v.y + (py / rect.height) * v.h;
    apply({
      x: sx - (px / rect.width) * v.w * f,
      y: sy - (py / rect.height) * v.h * f,
      w: v.w * f,
    });
  }

  function animateTo(target, duration = 600) {
    const from = { ...view.current };
    const t0 = performance.now();
    function step(now) {
      const p = Math.min((now - t0) / duration, 1);
      const e = 1 - Math.pow(1 - p, 3);
      apply({
        x: from.x + (target.x - from.x) * e,
        y: from.y + (target.y - from.y) * e,
        w: from.w + (target.w - from.w) * e,
      });
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // 1. Hent SVG'en og sæt startvisning
  useEffect(() => {
    fetch("/Map/map.svg")
      .then((r) => {
        if (!r.ok) throw new Error("Kunne ikke hente kortet");
        return r.text();
      })
      .then((text) => {
        wrapRef.current.innerHTML = text;
        const vb = getSvg().viewBox.baseVal;
        base.current = { x: vb.x, y: vb.y, w: vb.width, h: vb.height };
        wrapRef.current.style.setProperty("--kort-ratio", `${vb.width} / ${vb.height}`);

        const isMobile = window.matchMedia("(max-width: 767px)").matches;
        const zoom = isMobile ? MOBILE_START_ZOOM : 1;
        const b = base.current;
        const { r, fitW } = limits();
        const w = fitW / zoom;
        const h = w / r;

        start.current = {
          x: b.x + b.w * START_CENTER.x - w / 2,
          y: b.y + b.h * START_CENTER.y - h / 2,
          w,
        };
        apply(start.current);
        setLoaded(true);
      })
      .catch((err) => console.error(err));
  }, []);

  // 2. Fingre og mus
  useEffect(() => {
    if (!loaded) return;
    const el = wrapRef.current;
    const pointers = new Map();

    function onDown(e) {
      el.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    function onMove(e) {
      if (!pointers.has(e.pointerId)) return;
      const rect = el.getBoundingClientRect();
      const prev = pointers.get(e.pointerId);
      const cur = { x: e.clientX, y: e.clientY };

      if (pointers.size === 1) {
        const v = view.current;
        apply({
          x: v.x - ((cur.x - prev.x) / rect.width) * v.w,
          y: v.y - ((cur.y - prev.y) / rect.height) * v.h,
          w: v.w,
        });
      } else if (pointers.size === 2) {
        const other = [...pointers.entries()].find(([id]) => id !== e.pointerId)[1];
        const oldDist = Math.hypot(prev.x - other.x, prev.y - other.y);
        const newDist = Math.hypot(cur.x - other.x, cur.y - other.y);
        const mx = (cur.x + other.x) / 2 - rect.left;
        const my = (cur.y + other.y) / 2 - rect.top;
        if (oldDist > 0 && newDist > 0) zoomAt(mx, my, oldDist / newDist);
      }
      pointers.set(e.pointerId, cur);
    }

    function onUp(e) {
      pointers.delete(e.pointerId);
    }

    function onWheel(e) {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      zoomAt(e.clientX - rect.left, e.clientY - rect.top, e.deltaY > 0 ? 1.15 : 1 / 1.15);
    }

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("wheel", onWheel);
    };
  }, [loaded]);

  // 3. Tilpas, hvis skærmen ændrer størrelse (fx hvis telefonen drejes)
  useEffect(() => {
    if (!loaded) return;
    const onResize = () => apply(view.current);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [loaded]);

  // 4. Zoom til en sal
  useEffect(() => {
    if (!loaded || !activeRoom) return;
    const room = getSvg().querySelector(`#${activeRoom}`);
    if (!room) return;

    const box = room.getBBox();
    const { r } = limits();
    const pad = 40;
    let w = box.width + pad * 2;
    let h = box.height + pad * 2;
    if (w / h > r) h = w / r;
    else w = h * r;

    animateTo({
      x: box.x + box.width / 2 - w / 2,
      y: box.y + box.height / 2 - h / 2,
      w,
    });

    room.classList.add("kort__aktiv");
    return () => room.classList.remove("kort__aktiv");
  }, [loaded, activeRoom]);

  function center(factor) {
    const rect = wrapRef.current.getBoundingClientRect();
    zoomAt(rect.width / 2, rect.height / 2, factor);
  }

  return (
    <div className="kort__ramme">
      <div ref={wrapRef} className="kort" />
    </div>
  );
}
