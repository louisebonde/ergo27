"use client";
import { useEffect, useRef, useState } from "react";
import "./map.css";
import CTA from "../CTA/cta";

const MAX_ZOOM = 6;
const START_CENTER = { x: 0.5, y: 0.5 };

export default function Kort() {
  const wrapRef = useRef(null);
  const base = useRef(null);
  const view = useRef(null);
  const [loaded, setLoaded] = useState(false);

  const getSvg = () => wrapRef.current.querySelector("svg");
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  function limits() {
    const rect = wrapRef.current.getBoundingClientRect();
    const r = rect.width / rect.height;
    const b = base.current;
    const fitW = Math.max(b.w, b.h * r);
    return { r, fitW, minW: fitW / MAX_ZOOM };
  }

  function apply(v) {
    const b = base.current;
    const { r, fitW, minW } = limits();
    const w = clamp(v.w, minW, fitW);
    const h = w / r;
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

  useEffect(() => {
    fetch("/Map/map.svg")
      .then((response) => {
        if (!response.ok) throw new Error("Kunne ikke hente kortet");
        return response.text();
      })
      .then((text) => {
        wrapRef.current.innerHTML = text;
        const vb = getSvg().viewBox.baseVal;
        base.current = { x: vb.x, y: vb.y, w: vb.width, h: vb.height };
        wrapRef.current.style.setProperty("--kort-ratio", `${vb.width} / ${vb.height}`);

        const b = base.current;
        const { r, fitW } = limits();
        const w = fitW;

        apply({
          x: b.x + b.w * START_CENTER.x - w / 2,
          y: b.y + b.h * START_CENTER.y - w / r / 2,
          w,
        });
        setLoaded(true);
      })
      .catch((error) => console.error(error));
  }, []);

  useEffect(() => {
    if (!loaded) return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (!isMobile) return;

    const el = wrapRef.current;
    const pointers = new Map();

    function onDown(event) {
      el.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    }

    function onMove(event) {
      if (!pointers.has(event.pointerId)) return;

      const rect = el.getBoundingClientRect();
      const prev = pointers.get(event.pointerId);
      const cur = { x: event.clientX, y: event.clientY };

      if (pointers.size === 1) {
        const v = view.current;
        apply({
          x: v.x - ((cur.x - prev.x) / rect.width) * v.w,
          y: v.y - ((cur.y - prev.y) / rect.height) * v.h,
          w: v.w,
        });
      } else if (pointers.size === 2) {
        const other = [...pointers.entries()].find(([id]) => id !== event.pointerId)[1];
        const oldDist = Math.hypot(prev.x - other.x, prev.y - other.y);
        const newDist = Math.hypot(cur.x - other.x, cur.y - other.y);
        const mx = (cur.x + other.x) / 2 - rect.left;
        const my = (cur.y + other.y) / 2 - rect.top;

        if (oldDist > 0 && newDist > 0) {
          zoomAt(mx, my, oldDist / newDist);
        }
      }

      pointers.set(event.pointerId, cur);
    }

    function onUp(event) {
      pointers.delete(event.pointerId);
    }

    function onWheel(event) {
      event.preventDefault();
      const rect = el.getBoundingClientRect();
      zoomAt(event.clientX - rect.left, event.clientY - rect.top, event.deltaY > 0 ? 1.15 : 1 / 1.15);
    }

    function preventNativeTouchZoom(event) {
      event.preventDefault();
    }

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchmove", preventNativeTouchZoom, { passive: false });
    el.addEventListener("gesturestart", preventNativeTouchZoom, { passive: false });

    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchmove", preventNativeTouchZoom);
      el.removeEventListener("gesturestart", preventNativeTouchZoom);
    };
  }, [loaded]);

  useEffect(() => {
    if (!loaded) return;

    const onResize = () => {
      const isMobile = window.matchMedia("(max-width: 767px)").matches;

      if (!isMobile) {
        const b = base.current;
        const { fitW } = limits();
        apply({ x: b.x, y: b.y, w: fitW });
        return;
      }

      apply(view.current);
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [loaded]);

  return (
    <div className="kort__ramme">
      <div ref={wrapRef} className="kort" />
      <div className="kort__tilbage">
        <CTA
          text="Tilbage"
          variant="primary"
          onClick={() => {
            if (window.history.length > 1) {
              window.history.back();
            } else {
              window.location.assign("/");
            }
          }}
        />
      </div>
    </div>
  );
}
