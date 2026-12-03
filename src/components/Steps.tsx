import type { CSSProperties } from "react";
import { Cta, SectionHead } from "./ui";

const STEPS = [
  { n: "01", title: "Escolha seu curso", text: "Veja o conteúdo, a carga horária e o investimento de cada formação." },
  { n: "02", title: "Clique em “Quero me inscrever”", text: "Você é direcionado para o nosso WhatsApp, sem formulário e sem burocracia." },
  { n: "03", title: "Fale com um consultor", text: "Tire suas dúvidas, confira datas da próxima turma e formas de pagamento." },
  { n: "04", title: "Garanta sua vaga", text: "Pagamento no PIX ou em até 12x no cartão. As turmas são presenciais e as vagas, limitadas." },
];

type Props = { ctaTo?: string; ctaHref?: string };

export default function Steps({ ctaTo, ctaHref }: Props) {
  return (
    <section id="como-funciona" className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className="container-site">
        <SectionHead eyebrow="Como funciona" title="Da escolha à matrícula em" accent="4 passos." center />

        <div data-scroll-progress className="relative mt-16 md:mt-20">
          {/* trilho */}
          <div className="absolute top-0 bottom-0 left-[27px] w-[3px] rounded-full bg-light md:top-[27px] md:right-[12.5%] md:bottom-auto md:left-[12.5%] md:h-[3px] md:w-auto">
            <div className="timeline-fill timeline-fill-x size-full rounded-full bg-pink md:[transform-origin:left]" />
          </div>

          <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6" data-stagger="140">
            {STEPS.map((s) => (
              <li key={s.n} className="flex gap-5 md:flex-col md:items-center md:text-center">
                <span className="relative z-[1] grid size-14 shrink-0 place-items-center rounded-full bg-dark font-head text-base font-bold text-pink ring-[6px] ring-white">
                  {s.n}
                </span>
                <div>
                  <h3 className="font-head text-lg leading-snug font-semibold text-ink">{s.title}</h3>
                  <p className="mt-2 text-[15px] text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div data-reveal className="mt-16 flex justify-center" style={{ "--reveal-delay": "200ms" } as CSSProperties}>
          <Cta to={ctaTo} href={ctaHref} size="lg" icon={ctaHref ? "whats" : "arrow"} />
        </div>
      </div>
    </section>
  );
}
