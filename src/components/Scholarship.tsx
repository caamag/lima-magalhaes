import type { CSSProperties } from "react";
import { whatsappLink } from "../config";
import { Cta } from "./ui";

export default function Scholarship({ ctaTo, ctaHref }: { ctaTo?: string; ctaHref?: string }) {
  return (
    <section id="bolsa" className="relative overflow-hidden bg-cyan py-24 md:py-32">
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-[420px] rounded-full bg-white/25 blur-[90px]" />
      <div className="container-site relative grid items-center gap-10 md:grid-cols-[5fr_7fr] md:gap-16">
        <div data-reveal="left">
          <span className="eyebrow bg-black/10 text-black">Bolsa social</span>
          <h2 className="section-title mt-5 !text-black">
            Educação que transforma <span className="accent !text-black">oportunidades.</span>
          </h2>
        </div>
        <div data-reveal="right" style={{ "--reveal-delay": "150ms" } as CSSProperties} className="text-[16px] leading-relaxed text-[#0b2530] [&_strong]:text-black">
          <p>
            Acreditamos que a criatividade e o conhecimento devem estar ao alcance de todos. Por isso, a{" "}
            <strong>Lima &amp; Magalhães</strong> reserva <strong>uma bolsa social integral por turma</strong> para mães
            solo, pessoas negras de territórios periféricos, estudantes bolsistas de universidades particulares,
            empreendedores periféricos e pais desempregados.
          </p>
          <p className="mt-4">
            A seleção acontece mediante o envio de uma redação contando a história de vida do candidato. Além da formação
            gratuita, o contemplado recebe material didático e auxílio integral para o transporte.{" "}
            <strong>Porque talento não pode ser limitado pela condição social.</strong>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Cta to={ctaTo} href={ctaHref} variant="dark" icon={ctaHref ? "whats" : "arrow"}>
              Quero me inscrever
            </Cta>
            <Cta href={whatsappLink("Olá! Gostaria de solicitar a bolsa social.")} variant="outline" icon="none" className="!text-black !ring-black hover:!bg-black hover:!text-white">
              Solicitar bolsa
            </Cta>
          </div>
        </div>
      </div>
    </section>
  );
}
