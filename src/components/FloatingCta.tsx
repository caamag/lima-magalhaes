import { useState } from "react";
import { useMatch } from "react-router-dom";
import { whatsappLink } from "../config";
import { brl, DEFAULT_PRICE, findCourse, installmentValue, INSTALLMENTS, plainTitle } from "../data/courses";
import { useScrolledPast } from "../hooks/useMotion";
import { Cta, WhatsIcon } from "./ui";

/**
 * Elementos fixos de conversão:
 * - botão de WhatsApp com pulso (sempre visível)
 * - barra inferior no mobile com "Quero me inscrever" (aparece após o hero)
 */
export default function FloatingCta() {
  const [show, setShow] = useState(false);
  useScrolledPast(420, setShow);
  const match = useMatch("/cursos/:id");
  const course = findCourse(match?.params.id);

  const name = course ? plainTitle(course.title) : "";
  const href = course
    ? whatsappLink(`Olá! Quero me inscrever no curso "${name}".`)
    : undefined;
  const price = course?.price ?? DEFAULT_PRICE;

  return (
    <>
      {/* WhatsApp flutuante */}
      <a
        href={whatsappLink(course ? `Olá! Tenho dúvidas sobre o curso "${name}".` : "Olá! Gostaria de saber mais sobre os cursos.")}
        target="_blank"
        rel="noopener"
        aria-label="Falar no WhatsApp"
        className={`wa-ring fixed right-4 z-[60] grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-[var(--shadow-float)] transition-all duration-500 hover:scale-110 md:right-6 md:bottom-6 ${
          show && course ? "bottom-[92px]" : "bottom-4"
        }`}
        style={{ transitionTimingFunction: "var(--ease-out-expo)" }}
      >
        <WhatsIcon className="size-7" />
      </a>

      {course && href && (
        <>
          {/* Barra inferior (mobile) — só nas páginas de curso */}
          <div
            className={`fixed inset-x-0 bottom-0 z-[55] border-t border-white/10 bg-dark/95 px-4 py-3 backdrop-blur-md transition-transform duration-500 md:hidden ${
              show ? "translate-y-0" : "translate-y-full"
            }`}
            style={{ transitionTimingFunction: "var(--ease-out-expo)" }}
          >
            <div className="flex items-center gap-3">
              <div className="min-w-0 flex-1 leading-tight text-white">
                <span className="block text-[11px] text-white/60">{INSTALLMENTS}x de</span>
                <span className="font-head text-lg font-bold text-pink">{brl(installmentValue(price))}</span>
              </div>
              <Cta href={href} size="sm" icon="whats" className="!py-3">
                Quero me inscrever
              </Cta>
            </div>
          </div>

          {/* Pílula flutuante (desktop) — só nas páginas de curso */}
          <div
            className={`fixed bottom-6 left-1/2 z-[55] hidden -translate-x-1/2 transition-all duration-500 md:block ${
              show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
            }`}
            style={{ transitionTimingFunction: "var(--ease-out-expo)" }}
          >
            <div className="flex items-center gap-4 rounded-full bg-dark/90 py-2 pr-2 pl-6 text-white shadow-[var(--shadow-float)] ring-1 ring-white/10 backdrop-blur-md">
              <span className="font-head text-[13px] font-medium whitespace-nowrap">
                {name} · <span className="text-pink">{INSTALLMENTS}x de {brl(installmentValue(price))}</span>
              </span>
              <Cta href={href} size="sm" icon="whats">
                Quero me inscrever
              </Cta>
            </div>
          </div>
        </>
      )}
    </>
  );
}
