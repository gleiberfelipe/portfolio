import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Lista que rola de lado: com o dedo no celular; com o mouse, arrastando ou pelas setas. */
export function Rail({ className, active, children }: { className: string; active?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ x: 0, left: 0, pressed: false, moved: false });
  const [more, setMore] = useState({ left: false, right: false });

  useEffect(() => {
    const list = ref.current!;
    const check = () => {
      const left = list.scrollLeft > 4;
      const right = list.scrollLeft + list.clientWidth < list.scrollWidth - 4;
      setMore((m) => (m.left === left && m.right === right ? m : { left, right }));
    };
    const size = new ResizeObserver(check);
    size.observe(list);
    list.addEventListener("scroll", check, { passive: true });
    return () => {
      size.disconnect();
      list.removeEventListener("scroll", check);
    };
  }, []);

  useEffect(() => {
    // O item aberto fica no meio da lista.
    const list = ref.current!;
    const current = list.querySelector<HTMLElement>("[aria-current]");
    if (current) list.scrollLeft = current.offsetLeft - (list.clientWidth - current.offsetWidth) / 2;
  }, [active]);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.pressed) return;
    const distance = e.clientX - d.x;
    if (!d.moved && Math.abs(distance) > 5) {
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.classList.add("dragging");
    }
    if (d.moved) e.currentTarget.scrollLeft = d.left - distance;
  };
  const release = (e: PointerEvent<HTMLDivElement>) => {
    drag.current.pressed = false;
    e.currentTarget.classList.remove("dragging");
  };
  const step = (side: number) => ref.current?.scrollBy({ left: side * ref.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <div className="strip">
      <div
        ref={ref}
        className={className}
        onPointerDown={(e) => {
          if (e.pointerType === "mouse" && e.button === 0) drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, pressed: true, moved: false };
        }}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={(e) => { if (!drag.current.moved) release(e); }}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          // Soltar o mouse depois de arrastar não conta como clique.
          if (!drag.current.moved) return;
          drag.current.moved = false;
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        {children}
      </div>
      {more.left && <button type="button" className="arrow left" aria-label="Ver anteriores" onClick={() => step(-1)}><ChevronLeft /></button>}
      {more.right && <button type="button" className="arrow right" aria-label="Ver mais opções" onClick={() => step(1)}><ChevronRight /></button>}
    </div>
  );
}
