import type { CSSProperties } from "react";
import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import CourseCard from "../components/CourseCard";
import CourseDetails, { courseFacts, PriceCard } from "../components/CourseDetails";
import FinalCta from "../components/FinalCta";
import Html from "../components/Html";
import Scholarship from "../components/Scholarship";
import Steps from "../components/Steps";
import { Cta, Marquee, ScrollText, SplitLetters, SplitWords } from "../components/ui";
import { whatsappLink } from "../config";
import { brl, COURSES, DEFAULT_PRICE, findCourse, installmentValue, INSTALLMENTS, plainTitle } from "../data/courses";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export default function CoursePage() {
  const { id } = useParams();
  const course = findCourse(id);

  useEffect(() => {
    if (course) document.title = `${plainTitle(course.title)} | Lima & Magalhães`;
    return () => {
      document.title = "Lima & Magalhães";
    };
  }, [course]);

  if (!course) return <Navigate to="/" replace />;

  const page = course.page;
  const name = plainTitle(course.title);
  const href = whatsappLink(`Olá! Quero me inscrever no curso "${name}".`);
  const heroImage = page.heroImage ?? course.image.replace("w=900", "w=1920");
  const color = page.heroColor ?? "var(--color-pink)";
  const price = course.price ?? DEFAULT_PRICE;
  const longTitle = Math.max(...page.heroTitle.map((l) => l.length)) > 10;
  const marqueeItems = course.content.map((c) => (typeof c === "string" ? c : c.title)).slice(0, 8);
  const others = COURSES.filter((c) => c.id !== course.id).slice(0, 3);

  return (
    <>
      {/* ================= HERO ================= */}
      <section data-hero className="relative flex min-h-[680px] items-end overflow-hidden bg-dark text-white md:h-[100svh] md:max-h-[920px] md:items-center">
        <div data-parallax="0.25" className="absolute inset-[-8%_0] will-change-transform">
          <div className="hero-fx-img size-full">
          <img
            src={heroImage}
            alt=""
            {...{ fetchpriority: "high" }}
            decoding="async"
            className="hero-img size-full object-cover"
            style={{ objectPosition: page.heroPosition ?? "center" }}
          />
          </div>
        </div>
        {page.heroOverlay === false ? (
          <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-dark/40 md:bg-gradient-to-b md:from-dark/50 md:via-transparent md:to-dark/60" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-dark/30 md:bg-gradient-to-r md:from-dark/90 md:via-dark/40 md:to-transparent" />
        )}

        <div className="hero-fx-dim absolute inset-0 bg-dark" />

        <div className="hero-fx-content container-site relative z-[2] pt-32 pb-12 md:pt-[var(--header-h)] md:pb-0">
          <div className="hero-anim mb-6 flex flex-wrap gap-2">
            <span className="eyebrow eyebrow-light" style={i(0)}>
              Curso presencial · Mogi das Cruzes
            </span>
          </div>
          <SplitLetters
            lines={page.heroTitle}
            className={`font-head leading-[0.95] font-bold tracking-[-.03em] uppercase ${
              longTitle ? "text-[38px] sm:text-[60px] md:text-[80px]" : "text-[48px] sm:text-[72px] md:text-[96px]"
            } [text-shadow:0_4px_30px_rgba(0,0,0,.25)]`}
            style={{ color }}
          />
          <div className="hero-anim">
            {course.subtitle && (
              <p className="mt-5 max-w-[560px] text-[17px] text-white/80 md:text-lg" style={i(4)}>
                {course.subtitle}
              </p>
            )}
            <div className="mt-6 flex flex-wrap gap-2" style={i(5)}>
              {courseFacts(course)
                .slice(0, 3)
                .map((f) => (
                  <span key={f.label} className="glass rounded-full px-4 py-2 text-[13px] text-white/90">
                    <strong className="font-head font-semibold">{f.label}:</strong> {f.value.split(" (")[0].split(" —")[0]}
                  </span>
                ))}
            </div>
            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center" style={i(6)}>
              <Cta href={href} size="lg" icon="whats">
                Quero me inscrever
              </Cta>
              <div className="leading-tight">
                <span className="block text-[12px] text-white/60">{INSTALLMENTS}x de</span>
                <span className="font-head text-2xl font-bold">{brl(installmentValue(price))}</span>
                <span className="ml-2 text-[13px] text-white/60">ou {brl(price)} à vista</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FAIXA ================= */}
      <div className="bg-pink text-white">
        <Marquee items={marqueeItems} />
      </div>

      {/* ================= FRASE ================= */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-site">
          <ScrollText
            text={`${name}: ${course.hours.split(" (")[0]} de aulas presenciais, ${course.methodology ?? "muita prática"} e projetos práticos para o seu portfólio.`}
            highlight={name.toLowerCase().split(" ").filter((w) => w.length > 3)}
            className="max-w-[1000px] font-head text-[26px] leading-[1.25] font-semibold tracking-[-.02em] text-ink md:text-[44px]"
          />
        </div>
      </section>

      {/* ================= INTRO ================= */}
      <section className="bg-light py-24 md:py-32">
        <div className="container-site grid items-center gap-10 md:grid-cols-[5fr_7fr] md:gap-16">
          <div>
            <span data-reveal className="eyebrow">O curso</span>
            <SplitWords lines={[page.introTitle[0], { text: page.introTitle.slice(1).join(" "), className: "accent normal-case" }]} className="section-title mt-5" />
          </div>
          <div data-reveal="right" style={{ "--reveal-delay": "150ms" } as CSSProperties}>
            <Html as="p" html={page.intro} className="text-[17px] leading-relaxed text-muted [&_strong]:text-ink" />
            <div className="mt-8 flex flex-wrap gap-3">
              <Cta href={href} icon="whats">
                Quero me inscrever
              </Cta>
              <a href="#conteudo" className="btn btn-outline">
                Ver conteúdo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTEÚDO + PREÇO FIXO ================= */}
      <section id="conteudo" className="bg-white py-24 md:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
          <div>
            <span data-reveal className="eyebrow">Tudo sobre o curso</span>
            <SplitLetters as="h2" mode="scroll" lines={[name]} className="section-title mt-5 mb-10" />
            <CourseDetails course={course} href={href} />
          </div>

          <aside className="lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:self-start">
            <div data-reveal="right">
              <PriceCard course={course} href={href} />
            </div>
          </aside>
        </div>
      </section>

      {/* ================= OFERTA ================= */}
      <section data-scroll-progress className="bg-white py-6 md:py-10">
      <div className="expand relative overflow-hidden bg-dark py-24 text-white md:py-28">
        <div aria-hidden className="pointer-events-none absolute -top-32 -left-32 size-[480px] rounded-full bg-pink/25 blur-[130px]" />
        <div className="container-site relative grid items-center gap-10 md:grid-cols-[7fr_5fr] md:gap-16">
          <div data-reveal="left">
            <span className="eyebrow eyebrow-light">Vagas limitadas</span>
            <h2 className="section-title mt-5 !text-white">
              Sua vaga em <span className="accent">{name}</span> está a um clique.
            </h2>
            <p className="lead mt-5 !text-white/70">
              Clique em “Quero me inscrever” e fale agora com um consultor pelo WhatsApp para confirmar datas, tirar
              dúvidas e garantir seu lugar na próxima turma.
            </p>
          </div>
          <div data-reveal="right" style={{ "--reveal-delay": "150ms" } as CSSProperties}>
            <PriceCard course={course} href={href} dark />
          </div>
        </div>
      </div>
      </section>

      <Steps ctaHref={href} />

      <Scholarship ctaHref={href} />

      {/* ================= OUTROS CURSOS ================= */}
      <section className="bg-light py-24 md:py-28">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span data-reveal className="eyebrow">Outros cursos</span>
              <h2 data-reveal className="section-title mt-5">
                Continue sua <span className="accent">formação.</span>
              </h2>
            </div>
            <Link data-reveal to="/#cursos" className="font-head text-[13px] font-semibold text-pink hover:underline">
              Ver todos os cursos →
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3" data-stagger="110">
            {others.map((c) => (
              <div key={c.id}>
                <CourseCard course={c} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCta ctaHref={href} title={["Pronto para", "começar?"]} />
    </>
  );
}
