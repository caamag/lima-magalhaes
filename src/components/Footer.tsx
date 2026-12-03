import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ADDRESS, MAPS_LINK, PHONE_LABEL, whatsappLink } from "../config";
import { COURSES, courseLink, plainTitle } from "../data/courses";
import { Cta, WhatsIcon } from "./ui";

const h4 = "mb-5 font-head text-[12px] font-semibold uppercase tracking-[.16em] text-white/50";

export default function Footer() {
  return (
    <footer className="bg-[#010e0b] pb-24 text-[14px] text-white/70 md:pb-0">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr] md:gap-10 md:py-20">
        <div data-reveal>
          <img
            src="/img/logo.png"
            alt="Lima & Magalhães — Escola de Criatividade"
            width={879}
            height={174}
            loading="lazy"
            className="mb-5 h-10 w-auto"
          />
          <p className="max-w-[340px] leading-[1.7]">
            Escola de fotografia, direção de arte e criatividade em Mogi das Cruzes. Formamos novos olhares unindo
            técnica, repertório e prática profissional.
          </p>
          <Cta href={whatsappLink("Olá! Gostaria de falar com um consultor sobre os cursos.")} icon="whats" className="mt-7">
            Falar com um consultor
          </Cta>
        </div>

        <div data-reveal style={{ "--reveal-delay": "100ms" } as CSSProperties}>
          <h4 className={h4}>Cursos</h4>
          <ul className="grid gap-3">
            {COURSES.map((c) => (
              <li key={c.id}>
                <Link to={courseLink(c)} className="group inline-flex items-center gap-2 transition-colors hover:text-pink">
                  <span className="h-px w-3 bg-current transition-all duration-300 group-hover:w-5" />
                  {plainTitle(c.title)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal style={{ "--reveal-delay": "200ms" } as CSSProperties}>
          <h4 className={h4}>Contato</h4>
          <a
            href={whatsappLink("Olá! Gostaria de saber mais sobre os cursos.")}
            target="_blank"
            rel="noopener"
            className="mb-5 inline-flex items-center gap-2.5 font-head text-base font-semibold text-white transition-colors hover:text-whatsapp"
          >
            <WhatsIcon className="size-5 text-whatsapp" />
            {PHONE_LABEL}
          </a>
          <a href={MAPS_LINK} target="_blank" rel="noopener" className="group block leading-[1.7]">
            <strong className="block font-semibold text-white transition-colors group-hover:text-pink">
              {ADDRESS.place}
            </strong>
            {ADDRESS.street}
            <br />
            {ADDRESS.rooms}
            <br />
            {ADDRESS.city}
            <span className="mt-1 block text-[13px] text-pink">Ver no mapa →</span>
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-[12px] text-white/40">
        <div className="container-site">© {new Date().getFullYear()} Lima &amp; Magalhães. Todos os direitos reservados.</div>
      </div>
    </footer>
  );
}
