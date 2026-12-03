import type { CSSProperties } from "react";
import CourseCard from "../components/CourseCard";
import FinalCta from "../components/FinalCta";
import Location from "../components/Location";
import Scholarship from "../components/Scholarship";
import Steps from "../components/Steps";
import { Check, Cta, Marquee, ScrollText, SectionHead, SplitLetters, SplitWords } from "../components/ui";
import { whatsappLink } from "../config";
import { brl, COURSES, DEFAULT_PRICE, findCourse, installmentValue, INSTALLMENTS, plainTitle } from "../data/courses";

const d = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;
const i = (n: number) => ({ "--i": n }) as CSSProperties;

/** Ordem da vitrine: tecnologia em destaque. */
const FEATURED = ["sites", "fotografia"];
const ORDERED = [...COURSES].sort((a, b) => {
  const ia = FEATURED.indexOf(a.id);
  const ib = FEATURED.indexOf(b.id);
  return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
});

const STATS = [
  { value: 80, suffix: "%", label: "de aulas práticas" },
  { value: COURSES.length, suffix: "", label: "cursos presenciais" },
  { value: INSTALLMENTS, suffix: "x", label: "no cartão de crédito" },
  { value: 1, suffix: "", label: "bolsa integral por turma" },
];

const DIFFERENTIALS = [
  {
    title: "Criatividade + tecnologia",
    text: "Sites, inteligência artificial e ferramentas digitais fazem parte das aulas, aplicados a projetos criativos.",
    icon: "M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14",
  },
  {
    title: "Mão na massa desde a primeira aula",
    text: "80% prática e 20% teoria: saídas fotográficas, estúdio, código e projetos reais.",
    icon: "M4 7h3l2-3h6l2 3h3v12H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  },
  {
    title: "Professores do mercado",
    text: "Aprenda com quem dirigiu fotografia em campanha premiada em Cannes e cria sites e sistemas no dia a dia.",
    icon: "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.3 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z",
  },
  {
    title: "Você sai com portfólio",
    text: "Todo curso termina com um projeto final aplicado, pronto para mostrar a clientes e recrutadores.",
    icon: "M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4",
  },
];

const CODE = [
  { t: '<!-- meu-portfolio.html -->', c: "text-white/35" },
  { t: '<section class="hero">', c: "text-cyan" },
  { t: '  <h1>Oi, eu crio coisas.</h1>', c: "text-white" },
  { t: '  <a href="/projetos">Ver portfólio</a>', c: "text-white" },
  { t: "</section>", c: "text-cyan" },
  { t: "", c: "" },
  { t: 'const ideia = await ia.prompt("revisar layout");', c: "text-yellow" },
  { t: 'publicar("meusite.com.br");  // ✓ no ar', c: "text-pink" },
];

function SitesSpotlight() {
  const sites = findCourse("sites")!;
  const price = sites.price ?? DEFAULT_PRICE;
  return (
    <section data-scroll-progress className="relative overflow-hidden bg-dark py-24 text-white md:py-32">
      <div aria-hidden className="pointer-events-none absolute -top-40 right-0 size-[600px] rounded-full bg-cyan/15 blur-[140px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-20 size-[500px] rounded-full bg-pink/20 blur-[140px]" />
      {/* grade de fundo "tech" que se move com o scroll */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:48px_48px]"
        style={{ backgroundPosition: "0 calc(var(--p, 0) * 200px)" }}
      />

      <div className="container-site relative grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <span data-reveal className="eyebrow eyebrow-light">
            Destaque · Tecnologia
          </span>
          <SplitLetters
            as="h2"
            mode="scroll"
            lines={["Desenvolvimento", { text: "de sites com IA", className: "text-pink" }]}
            className="mt-6 font-head text-[38px] leading-[1] font-bold tracking-[-.03em] uppercase sm:text-[52px] lg:text-[60px]"
          />
          <p data-reveal style={d(150)} className="mt-6 max-w-[520px] text-[16px] leading-relaxed text-white/70 md:text-lg">
            Aprenda HTML, CSS e JavaScript do zero e use a inteligência artificial como parceira para criar, revisar e
            publicar sites profissionais. Você sai do curso com o seu <strong className="text-white">portfólio no ar</strong>.
          </p>
          <ul className="mt-7 grid gap-3" data-stagger="90">
            {sites.outcomes!.slice(0, 4).map((o) => (
              <li key={o} className="flex gap-3 text-[15px] text-white/80">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-pink/20 text-pink">
                  <Check className="size-3" />
                </span>
                {o}
              </li>
            ))}
          </ul>
          <div data-reveal style={d(200)} className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center">
            <Cta href={whatsappLink('Olá! Quero me inscrever no curso "Desenvolvimento de sites".')} size="lg" icon="whats">
              Quero me inscrever
            </Cta>
            <div className="leading-tight">
              <span className="block text-[12px] text-white/55">{INSTALLMENTS}x de</span>
              <span className="font-head text-2xl font-bold">{brl(installmentValue(price))}</span>
              <span className="ml-2 text-[13px] text-white/55">ou {brl(price)} à vista</span>
            </div>
          </div>
        </div>

        {/* editor de código */}
        <div data-reveal="right" style={d(150)} className="relative">
          <div data-tilt className="rounded-[24px] bg-[#04110d] shadow-[0_40px_80px_-30px_rgba(0,0,0,.8)] ring-1 ring-white/10 transition-transform duration-300">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
              <span className="size-3 rounded-full bg-pink" />
              <span className="size-3 rounded-full bg-yellow" />
              <span className="size-3 rounded-full bg-cyan" />
              <span className="ml-3 font-mono text-[12px] text-white/40">lima-magalhaes / portfolio</span>
            </div>
            <pre className="overflow-hidden px-5 py-6 font-mono text-[12.5px] leading-[1.9] sm:text-[14px]" data-stagger="260" data-stagger-type="type">
              {CODE.map((l, k) => (
                <div key={k} className={l.c}>
                  <span className="mr-4 inline-block w-4 text-right text-white/20 select-none">{k + 1}</span>
                  {l.t || " "}
                </div>
              ))}
              <div>
                <span className="mr-4 inline-block w-4 text-right text-white/20 select-none">{CODE.length + 1}</span>
                <span className="caret" />
              </div>
            </pre>
          </div>
          <div className="float-slow absolute -bottom-6 -left-4 rounded-2xl bg-pink px-5 py-4 shadow-[var(--shadow-glow)] sm:-left-8">
            <span className="block font-head text-[13px] font-semibold">Site publicado</span>
            <span className="text-[12px] text-white/85">com domínio próprio ✓</span>
          </div>
          <div className="float-slow absolute -top-6 -right-2 rounded-2xl bg-white px-5 py-3 text-dark shadow-[var(--shadow-float)] [animation-delay:-3s] sm:-right-6">
            <span className="font-head text-[13px] font-semibold">+ IA no fluxo</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {

  return (
    <>
      {/* ================= HERO ================= */}
      <section data-hero className="relative flex min-h-[680px] items-end overflow-hidden bg-dark text-white md:h-[100svh] md:max-h-[960px] md:items-center">
        <div data-parallax="0.25" className="absolute inset-[-8%_0] will-change-transform">
          <div className="hero-fx-img size-full">
            <img
              src="/img/banner-home.webp"
              alt=""
              {...{ fetchpriority: "high" }}
              decoding="async"
              className="hero-img size-full object-cover object-[70%_center] md:object-[85%_center]"
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-dark/30 md:bg-gradient-to-r md:from-dark/90 md:via-dark/40 md:to-transparent" />
        <div className="hero-fx-dim absolute inset-0 bg-dark" />
        <div aria-hidden className="absolute -bottom-40 -left-40 size-[520px] rounded-full bg-pink/20 blur-[130px]" />

        <div className="hero-fx-content container-site relative z-[2] pt-32 pb-14 md:pt-[var(--header-h)] md:pb-0">
          <div className="hero-anim mb-6">
            <span className="eyebrow eyebrow-light" style={i(0)}>
              Escola de criatividade e tecnologia · Mogi das Cruzes
            </span>
          </div>
          <SplitLetters
            lines={["Criatividade", { text: "que move o mundo", className: "text-pink" }]}
            className="display max-w-[960px]"
          />
          <div className="hero-anim">
            <p className="mt-6 max-w-[540px] text-[16px] leading-relaxed text-white/75 md:text-lg" style={i(5)}>
              Cursos presenciais de desenvolvimento de sites com IA, fotografia, direção de arte e empreendedorismo
              criativo. Do primeiro clique ao seu portfólio no ar.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row" style={i(6)}>
              <Cta to="/#cursos" size="lg">
                Quero me inscrever
              </Cta>
              <Cta href={whatsappLink("Olá! Gostaria de saber mais sobre os cursos.")} variant="ghost" size="lg" icon="whats">
                Falar com consultor
              </Cta>
            </div>
          </div>
        </div>

        {/* indicador de scroll */}
        <a href="#cursos" aria-label="Ver cursos" className="hero-fx-content absolute bottom-8 left-1/2 z-[2] hidden -translate-x-1/2 md:block">
          <span className="flex h-11 w-7 justify-center rounded-full ring-2 ring-white/40">
            <span className="mt-2 h-2.5 w-1 animate-bounce rounded-full bg-white" />
          </span>
        </a>
      </section>

      {/* ================= FAIXA ================= */}
      <div className="relative z-[3] -mt-px bg-pink text-white">
        <Marquee items={[...ORDERED.map((c) => plainTitle(c.title)), "Inteligência artificial", "80% prática", "Vagas limitadas"]} />
      </div>

      {/* ================= MANIFESTO ================= */}
      <section className="bg-white py-24 md:py-36">
        <div className="container-site">
          <span data-reveal className="eyebrow">Nosso jeito</span>
          <ScrollText
            text="Criatividade e tecnologia caminham juntas. Aqui você aprende a criar imagens, marcas e sites que movem pessoas e geram negócios."
            highlight={["criatividade", "tecnologia", "sites"]}
            className="mt-6 max-w-[1000px] font-head text-[28px] leading-[1.2] font-semibold tracking-[-.02em] text-ink md:text-[48px]"
          />
        </div>
      </section>

      {/* ================= CURSOS ================= */}
      <section id="cursos" className="bg-light py-24 md:py-32">
        <div className="container-site">
          <SectionHead
            eyebrow="Nossos cursos"
            title="Escolha seu curso e"
            accent="garanta sua vaga."
            text="Turmas presenciais, pequenas e com vagas limitadas. Clique no curso e fale direto com a gente."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-6" data-stagger="110">
            {ORDERED.map((c, idx) => (
              <div key={c.id} className={idx < 2 ? "md:col-span-3" : "md:col-span-2"}>
                <CourseCard course={c} featured={idx < 2} tag={c.id === "sites" ? "Tecnologia" : undefined} />
              </div>
            ))}
          </div>

          <div data-reveal className="mt-10 flex flex-col items-center justify-between gap-5 rounded-[28px] bg-dark px-7 py-7 text-white md:flex-row md:px-10">
            <div>
              <p className="font-head text-lg font-semibold">Ainda em dúvida sobre qual curso escolher?</p>
              <p className="text-white/65">Um consultor te ajuda a encontrar a formação ideal para o seu momento.</p>
            </div>
            <Cta href={whatsappLink("Olá! Estou em dúvida sobre qual curso escolher. Pode me ajudar?")} icon="whats" className="shrink-0">
              Falar com um consultor
            </Cta>
          </div>
        </div>
      </section>

      {/* ================= DESTAQUE: SITES ================= */}
      <SitesSpotlight />

      {/* ================= DIFERENCIAIS ================= */}
      <section data-scroll-progress className="bg-white py-6 md:py-10">
        <div className="expand relative overflow-hidden bg-dark py-24 text-white md:py-32">
          <div aria-hidden className="pointer-events-none absolute top-1/3 -right-40 size-[560px] rounded-full bg-pink/20 blur-[140px]" />
          <div className="container-site relative">
            <SectionHead light eyebrow="Por que a Lima & Magalhães" title="Uma escola feita por criativos," accent="para criativos." />

            <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] bg-white/10 md:grid-cols-4" data-stagger="100">
              {STATS.map((s) => (
                <div key={s.label} className="bg-dark p-6 md:p-8">
                  <span
                    data-count={s.value}
                    data-suffix={s.suffix}
                    className="block font-head text-[44px] leading-none font-bold tracking-[-.03em] text-pink md:text-[64px]"
                  >
                    0{s.suffix}
                  </span>
                  <span className="mt-3 block text-[14px] text-white/65">{s.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger="100">
              {DIFFERENTIALS.map((f) => (
                <div key={f.title} data-tilt className="glass group rounded-[24px] p-6 transition-[background-color,transform] duration-300 hover:bg-white/12">
                  <span className="grid size-12 place-items-center rounded-2xl bg-pink/15 text-pink transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" className="size-6">
                      <path d={f.icon} />
                    </svg>
                  </span>
                  <h3 className="mt-5 font-head text-[17px] leading-snug font-semibold">{f.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/65">{f.text}</p>
                </div>
              ))}
            </div>

            <div data-reveal className="mt-12 flex justify-center">
              <Cta to="/#cursos" size="lg">
                Quero me inscrever
              </Cta>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SOBRE ================= */}
      <section id="sobre" className="overflow-hidden bg-white py-24 md:py-32">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative order-2 h-[420px] md:h-[520px] lg:order-1">
            <div data-reveal="clip" className="absolute top-0 left-0 h-[72%] w-[78%] overflow-hidden rounded-[28px] shadow-[var(--shadow-card)]">
              <div data-parallax="0.08" className="absolute inset-[-10%_0]">
                <img src="/img/banner-direcao-arte.webp" alt="Ensaio de direção de arte" loading="lazy" decoding="async" className="size-full object-cover object-[60%_center]" />
              </div>
            </div>
            <div data-reveal="clip" style={d(200)} className="absolute right-0 bottom-0 h-[55%] w-[62%] overflow-hidden rounded-[28px] ring-8 ring-white shadow-[var(--shadow-card)]">
              <div data-parallax="-0.08" className="absolute inset-[-10%_0]">
                <img src="/img/banner-sites.webp" alt="Aula de desenvolvimento de sites" loading="lazy" decoding="async" className="size-full object-cover" />
              </div>
            </div>
            <div data-reveal="scale" style={d(400)} className="float-slow absolute bottom-[38%] left-[6%] rounded-2xl bg-dark px-5 py-4 text-white shadow-[var(--shadow-float)]">
              <span className="block font-head text-2xl font-bold text-pink">Cannes</span>
              <span className="text-[12px] text-white/70">campanha premiada</span>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span data-reveal className="eyebrow">Sobre a escola</span>
            <SplitWords lines={["De criativo", { text: "para criativos.", className: "accent normal-case" }]} className="section-title mt-5" />
            <div className="mt-6 grid gap-4 text-[16px] leading-relaxed text-muted [&_strong]:font-semibold [&_strong]:text-ink" data-stagger="90">
              <p className="text-[18px] text-ink">
                Nossa escola nasce do propósito de transformar a maneira como as pessoas enxergam, criam e publicam
                imagens e ideias.
              </p>
              <p>
                Idealizada por <strong>William Magalhães</strong> e <strong>Janayna Lima</strong>, une duas trajetórias e
                uma paixão em comum: desenvolver pessoas por meio da criatividade, do conhecimento e da tecnologia.
              </p>
              <p>
                <strong>William</strong> é fotógrafo, publicitário e diretor de arte, com campanhas para grandes marcas,
                reconhecimento no Fearless e direção de fotografia em uma campanha premiada em Cannes.{" "}
                <strong>Janayna</strong> é advogada e empreendedora e acredita no conhecimento como ferramenta de
                transformação.
              </p>
              <p>
                Também atuamos com <strong>tecnologia e desenvolvimento de software</strong>: criamos sites, sistemas e
                soluções digitais no dia a dia e levamos essa prática de mercado para dentro da sala de aula.
              </p>
              <div className="pt-3">
                <Cta to="/#cursos">Quero me inscrever</Cta>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Steps ctaTo="/#cursos" />

      <Scholarship ctaTo="/#cursos" />

      <Location />

      <FinalCta ctaTo="/#cursos" />
    </>
  );
}
