import { useState, type CSSProperties } from "react";
import { Link, useMatch } from "react-router-dom";
import { whatsappLink } from "../config";
import { findCourse, plainTitle } from "../data/courses";
import { useScrolledPast } from "../hooks/useMotion";
import { Cta } from "./ui";

export const NAV_LINKS = [
  { label: "Cursos", to: "/#cursos" },
  { label: "Como funciona", to: "/#como-funciona" },
  { label: "Sobre", to: "/#sobre" },
  { label: "Bolsa social", to: "/#bolsa" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useScrolledPast(24, setScrolled);
  const close = () => setOpen(false);

  const match = useMatch("/cursos/:id");
  const course = findCourse(match?.params.id);
  const accent = course?.page.headerAccent ?? "var(--color-pink)";
  const ctaHref = whatsappLink(
    course
      ? `Olá! Gostaria de falar com um consultor sobre o curso "${plainTitle(course.title)}".`
      : "Olá! Gostaria de falar com um consultor sobre os cursos.",
  );
  const solid = scrolled || open;

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[70] h-[3px]">
        <div id="scroll-progress" className="scroll-progress h-full bg-[var(--accent)]" style={{ "--accent": accent } as CSSProperties} />
      </div>

      <header
        className={`fixed inset-x-0 top-0 z-[65] transition-[background-color,backdrop-filter,box-shadow] duration-500 ${
          solid ? "bg-dark/85 shadow-[0_10px_30px_-15px_rgba(0,0,0,.5)] backdrop-blur-lg" : "bg-transparent"
        }`}
        style={{ "--accent": accent } as CSSProperties}
      >
        <div className="container-site flex h-[var(--header-h)] items-center gap-6 lg:gap-10">
          <Link to="/" onClick={close} aria-label="Lima & Magalhães - início" className="flex shrink-0 items-center">
            <span
              role="img"
              aria-label="Lima & Magalhães — Escola de Criatividade"
              className="block aspect-[879/174] h-[30px] bg-[var(--accent)] transition-colors duration-300 [mask:url(/img/logo.png)_center/contain_no-repeat] sm:h-[38px]"
            />
          </Link>

          <nav
            aria-label="Menu principal"
            className={`absolute inset-x-0 top-[var(--header-h)] flex flex-col overflow-hidden bg-dark/95 backdrop-blur-lg transition-[max-height] duration-500 lg:static lg:max-h-none lg:flex-row lg:gap-7 lg:bg-transparent lg:backdrop-blur-none ${
              open ? "max-h-[480px]" : "max-h-0"
            }`}
          >
            {NAV_LINKS.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                onClick={close}
                className="group relative border-t border-white/10 px-5 py-4 font-head text-[13px] font-medium whitespace-nowrap text-white/85 transition-colors hover:text-white lg:border-0 lg:p-0"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 hidden h-[2px] w-full origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 group-hover:scale-x-100 lg:block" />
              </Link>
            ))}
            <div className="p-5 lg:hidden">
              <Cta href={ctaHref} block icon="whats">
                Falar com um consultor
              </Cta>
            </div>
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <Cta
              href={ctaHref}
              size="sm"
              icon="whats"
              className="hidden sm:inline-flex"
            >
              Falar com um consultor
            </Cta>
            <button
              type="button"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="relative grid size-10 cursor-pointer place-items-center rounded-full ring-1 ring-white/20 lg:hidden"
            >
              <span className={`absolute h-0.5 w-5 bg-white transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[5px]"}`} />
              <span className={`absolute h-0.5 w-5 bg-white transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[5px]"}`} />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
