import type { CSSProperties } from "react";
import { ADDRESS, MAPS_DIRECTIONS, MAPS_EMBED, whatsappLink } from "../config";
import { Cta } from "./ui";

export default function Location() {
  return (
    <section id="localizacao" className="bg-light py-24 md:py-32">
      <div className="container-site grid items-center gap-10 md:grid-cols-[5fr_7fr] md:gap-14">
        <div data-reveal="left">
          <span className="eyebrow">Onde estamos</span>
          <h2 className="section-title mt-5">
            No coração de <span className="accent">Mogi das Cruzes.</span>
          </h2>
          <p className="mt-6 text-[15px] leading-relaxed text-muted">
            <strong className="block font-head text-[17px] font-semibold text-ink">{ADDRESS.place}</strong>
            {ADDRESS.street}
            <br />
            {ADDRESS.rooms}
            <br />
            {ADDRESS.city}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Cta href={whatsappLink("Olá! Gostaria de falar com um consultor sobre os cursos.")} icon="whats">
              Falar com um consultor
            </Cta>
            <Cta href={MAPS_DIRECTIONS} variant="outline" icon="none">
              Como chegar
            </Cta>
          </div>
        </div>

        <div
          data-reveal="clip"
          style={{ "--reveal-delay": "150ms" } as CSSProperties}
          className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#e5e3df] shadow-[var(--shadow-card)] md:aspect-[16/11]"
        >
          <iframe
            src={MAPS_EMBED}
            title={`Mapa: ${ADDRESS.place}, ${ADDRESS.city}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
