import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Motor único de animações da página.
 * - [data-reveal]          → aparece ao entrar na tela (fade/slide/scale/blur)
 * - [data-stagger]         → filhos aparecem em cascata
 * - [data-count="80"]      → número conta até o valor ao aparecer
 * - [data-parallax="0.2"]  → desloca no eixo Y conforme o scroll
 * - [data-scroll-progress] → recebe --p (0..1) conforme atravessa a tela
 * - [data-hero]            → recebe --hp (0..1) enquanto o hero sai da tela
 * - [data-tilt]            → inclina em 3D seguindo o mouse
 * - #scroll-progress       → barra de progresso da página
 * Tudo em um único listener passivo + requestAnimationFrame.
 */
export function useMotion() {
  const { pathname } = useLocation();

  useEffect(() => {
    // ---------- cascata ----------
    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((group) => {
      const step = Number(group.dataset.stagger) || 90;
      Array.from(group.children).forEach((child, i) => {
        const el = child as HTMLElement;
        if (!el.hasAttribute("data-reveal")) el.setAttribute("data-reveal", group.dataset.staggerType || "");
        el.style.setProperty("--reveal-delay", `${i * step}ms`);
      });
    });

    // ---------- revelar + contadores ----------
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible), [data-count]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add("is-visible");
          if (el.dataset.count) countUp(el);
          io.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));

    // ---------- scroll: parallax, progresso, timeline ----------
    const parallax = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    const progressEls = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-progress]"));
    const heroes = Array.from(document.querySelectorAll<HTMLElement>("[data-hero]"));
    const bar = document.getElementById("scroll-progress");
    const noMotion = reduced();
    let ticking = false;

    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      bar?.style.setProperty("--progress", String(max > 0 ? window.scrollY / max : 0));

      if (!noMotion) {
        for (const el of parallax) {
          const r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) continue;
          const speed = Number(el.dataset.parallax) || 0.2;
          const center = r.top + r.height / 2 - vh / 2;
          el.style.transform = `translate3d(0, ${(-center * speed).toFixed(1)}px, 0)`;
        }
      }
      for (const el of heroes) {
        const h = el.offsetHeight || vh;
        const hp = noMotion ? 0 : Math.min(1, Math.max(0, window.scrollY / h));
        el.style.setProperty("--hp", hp.toFixed(3));
      }
      for (const el of progressEls) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const start = vh * 0.8;
        const p = Math.min(1, Math.max(0, (start - r.top) / (r.height + start - vh * 0.35)));
        const enter = noMotion ? 1 : Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
        el.style.setProperty("--p", p.toFixed(3));
        el.style.setProperty("--enter", enter.toFixed(3));
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    // ---------- tilt 3D (só com mouse) ----------
    const tiltOff: (() => void)[] = [];
    if (!noMotion && window.matchMedia("(hover: hover)").matches) {
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`;
          el.style.transitionDelay = "0ms";
        };
        const leave = () => (el.style.transform = "");
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        tiltOff.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });
    }
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      io.disconnect();
      tiltOff.forEach((f) => f());
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);
}

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix ?? "";
  if (reduced()) {
    el.textContent = `${target}${suffix}`;
    return;
  }
  const dur = 1400;
  const t0 = performance.now();
  const tick = (t: number) => {
    const k = Math.min(1, (t - t0) / dur);
    const eased = 1 - Math.pow(1 - k, 4);
    el.textContent = `${Math.round(target * eased)}${suffix}`;
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/** Retorna true depois que a página rolou além de `offset` px. */
export function useScrolledPast(offset: number, set: (v: boolean) => void) {
  useEffect(() => {
    let last: boolean | null = null;
    const check = () => {
      const v = window.scrollY > offset;
      if (v !== last) {
        last = v;
        set(v);
      }
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [offset, set]);
}
