import type { CSSProperties } from "react";
import { whatsappLink } from "../config";
import { Cta, SplitLetters } from "./ui";

type Props = { ctaTo?: string; ctaHref?: string; title?: string[]; text?: string };

export default function FinalCta({
  ctaTo,
  ctaHref,
  title = ["Comece hoje a", "transformar o seu olhar."],
  text = "As turmas são presenciais e as vagas são limitadas. Garanta a sua antes que a próxima turma feche.",
}: Props) {
  return (
    <section className="relative overflow-hidden bg-dark py-24 text-white md:py-36">
      {/* brilhos de fundo */}
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[520px] rounded-full bg-pink/25 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 -bottom-48 size-[480px] rounded-full bg-cyan/15 blur-[120px]" />

      <div className="container-site relative text-center">
        <span data-reveal className="eyebrow eyebrow-light">Vagas limitadas</span>
        <SplitLetters
          as="h2"
          mode="scroll"
          lines={[title[0], { text: title[1], className: "text-pink" }]}
          className="mx-auto mt-6 max-w-[900px] font-head text-[36px] leading-[1.02] font-bold tracking-[-.03em] uppercase sm:text-[52px] md:text-[72px]"
        />
        <p data-reveal style={{ "--reveal-delay": "200ms" } as CSSProperties} className="mx-auto mt-6 max-w-[560px] text-[16px] text-white/70 md:text-lg">
          {text}
        </p>
        <div data-reveal style={{ "--reveal-delay": "300ms" } as CSSProperties} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Cta to={ctaTo} href={ctaHref} size="lg" icon={ctaHref ? "whats" : "arrow"} />
          {!ctaHref && (
            <Cta href={whatsappLink("Olá! Gostaria de saber mais sobre os cursos da Lima & Magalhães.")} variant="ghost" size="lg" icon="whats">
              Falar no WhatsApp
            </Cta>
          )}
        </div>
      </div>
    </section>
  );
}
