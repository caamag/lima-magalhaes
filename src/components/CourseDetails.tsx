import type { CSSProperties, ReactNode } from "react";
import type { Course, Lesson } from "../data/courses";
import { DEFAULT_PAYMENT, DEFAULT_PRICE, INSTALLMENTS, brl, installmentValue } from "../data/courses";
import { ADDRESS, MAPS_LINK } from "../config";
import Html from "./Html";
import { Check, Cta } from "./ui";

const h3 = "font-head text-[22px] font-bold tracking-[-.01em] text-ink md:text-[26px]";
const h5 = "mt-3 mb-2 font-head text-[11px] font-semibold uppercase tracking-[.14em] text-pink";

function Block({ title, children, delay = 0 }: { title: string; children: ReactNode; delay?: number }) {
  return (
    <div data-reveal style={{ "--reveal-delay": `${delay}ms` } as CSSProperties} className="border-t border-black/8 pt-10">
      <h3 className={`${h3} mb-6`}>{title}</h3>
      {children}
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="bullets">
      {items.map((i) => (
        <Html key={i} as="li" html={i} />
      ))}
    </ul>
  );
}

function LessonItem({ lesson }: { lesson: Lesson }) {
  return (
    <li>
      <details className="lesson">
        <summary className="relative flex cursor-pointer flex-col py-4 pr-14 pl-14">
          <span className="font-head text-[15px] font-semibold text-ink">{lesson.title}</span>
          {lesson.theme && <span className="text-[14px] text-muted italic">{lesson.theme}</span>}
          {lesson.badge && (
            <span className="mt-2 self-start rounded-full bg-pink px-2.5 py-0.5 font-head text-[10.5px] font-semibold tracking-[.04em] text-white uppercase">
              {lesson.badge}
            </span>
          )}
        </summary>
        <div className="px-5 pb-5 md:pl-14">
          {lesson.topics && (
            <>
              <h5 className={h5}>Conteúdo</h5>
              <Bullets items={lesson.topics} />
            </>
          )}
          {lesson.practice && (
            <>
              <h5 className={`${h5} mt-5`}>
                Atividade prática
                {lesson.practiceDuration && (
                  <span className="font-body font-normal tracking-normal text-muted normal-case"> ({lesson.practiceDuration})</span>
                )}
              </h5>
              <Bullets items={lesson.practice} />
            </>
          )}
          {lesson.delivery && (
            <p className="mt-4 rounded-xl bg-light px-4 py-3 text-[14px] text-[#444]">
              <strong>Entrega:</strong> {lesson.delivery}
            </p>
          )}
        </div>
      </details>
    </li>
  );
}

export function courseFacts(course: Course) {
  return [
    { label: "Carga horária", value: course.hours },
    course.duration && { label: "Duração", value: course.duration },
    course.format && { label: "Formato", value: course.format },
    course.methodology && { label: "Metodologia", value: course.methodology },
  ].filter(Boolean) as { label: string; value: string }[];
}

/** Card de preço + CTA. Usado na coluna fixa e repetido ao longo da página. */
export function PriceCard({ course, href, dark }: { course: Course; href: string; dark?: boolean }) {
  const price = course.price ?? DEFAULT_PRICE;
  return (
    <div
      className={`overflow-hidden rounded-[28px] p-6 md:p-7 ${
        dark ? "glass text-white" : "bg-white shadow-[var(--shadow-card)] ring-1 ring-black/5"
      }`}
    >
      <span className={`eyebrow ${dark ? "eyebrow-light" : ""}`}>Investimento</span>
      <div className="mt-4 leading-tight">
        <span className={`block text-[13px] ${dark ? "text-white/60" : "text-muted"}`}>{INSTALLMENTS}x de</span>
        <span className="font-head text-[40px] font-bold tracking-[-.02em] text-pink">{brl(installmentValue(price))}</span>
        <span className={`block text-[14px] ${dark ? "text-white/70" : "text-muted"}`}>
          ou <strong className={dark ? "text-white" : "text-ink"}>{brl(price)}</strong> à vista no PIX
        </span>
      </div>
      <ul className={`mt-5 grid gap-2 text-[14px] ${dark ? "text-white/80" : "text-[#4a4a4a]"}`}>
        {[...(course.payment ?? DEFAULT_PAYMENT), "Aulas presenciais em Mogi das Cruzes"].map((p) => (
          <li key={p} className="flex items-center gap-2">
            <Check className="size-4 shrink-0 text-pink" />
            {p}
          </li>
        ))}
      </ul>
      <Cta href={href} block icon="whats" className="mt-6">
        Quero me inscrever
      </Cta>
      <p className={`mt-3 text-center text-[12px] ${dark ? "text-white/50" : "text-muted"}`}>
        Você será atendido pelo WhatsApp em instantes.
      </p>
    </div>
  );
}

export default function CourseDetails({ course, href }: { course: Course; href: string }) {
  const description = ([] as string[]).concat(course.description);

  return (
    <div className="grid gap-12 text-[15px] leading-relaxed text-[#4a4a4a]">
      {/* fatos rápidos */}
      <div className="grid gap-3 sm:grid-cols-2" data-stagger="80" data-stagger-type="scale">
        {courseFacts(course).map((f) => (
          <div key={f.label} className="rounded-2xl bg-light px-5 py-4">
            <span className="block font-head text-[11px] font-semibold tracking-[.14em] text-pink uppercase">{f.label}</span>
            <span className="mt-1 block font-head text-[15px] font-semibold text-ink">{f.value}</span>
          </div>
        ))}
      </div>

      {course.notice && (
        <p data-reveal className="flex items-start gap-3 rounded-2xl bg-pink-soft px-5 py-4 font-semibold text-ink">
          <span className="mt-1.5 size-2 shrink-0 animate-pulse rounded-full bg-pink" />
          {course.notice}
        </p>
      )}

      <Block title="Sobre o curso">
        <div className="grid gap-4">
          {description.map((p) => (
            <Html key={p} as="p" html={p} className="[&_strong]:text-ink" />
          ))}
        </div>
        {course.highlight && (
          <blockquote className="relative mt-8 overflow-hidden rounded-[24px] bg-dark px-7 py-8 text-white">
            <span aria-hidden className="absolute -top-6 right-4 font-serif text-[160px] leading-none text-pink/25">”</span>
            <p className="relative font-head text-xl leading-snug font-semibold sm:text-2xl">{course.highlight.title}</p>
            {course.highlight.text && <p className="relative mt-3 text-[15px] text-white/70">{course.highlight.text}</p>}
          </blockquote>
        )}
      </Block>

      {course.audience && (
        <Block title="Para quem é">
          <Bullets items={course.audience} />
        </Block>
      )}
      {course.outcomes && (
        <Block title="Ao final do curso, você será capaz de">
          <Bullets items={course.outcomes} />
        </Block>
      )}
      {course.requirements && (
        <Block title="Requisitos">
          <Bullets items={course.requirements} />
        </Block>
      )}

      <Block title={course.contentTitle ?? "Conteúdo programático"}>
        <ol className="numbered">
          {course.content.map((item) =>
            typeof item === "string" ? <li key={item}>{item}</li> : <LessonItem key={item.title} lesson={item} />,
          )}
        </ol>
      </Block>

      {/* CTA no meio do conteúdo */}
      <div data-reveal="scale" className="relative overflow-hidden rounded-[28px] bg-pink px-7 py-8 text-white md:flex md:items-center md:justify-between md:gap-6 md:px-10">
        <div aria-hidden className="absolute -top-16 -right-10 size-48 rounded-full bg-white/15 blur-2xl" />
        <div className="relative">
          <p className="font-head text-xl font-bold md:text-2xl">Gostou do conteúdo?</p>
          <p className="mt-1 text-white/85">Garanta sua vaga antes que a turma feche.</p>
        </div>
        <Cta href={href} variant="dark" icon="whats" className="relative mt-5 md:mt-0">
          Quero me inscrever
        </Cta>
      </div>

      {course.sections?.map((s) => {
        const List = s.ordered ? "ol" : "ul";
        return (
          <Block key={s.title} title={s.title}>
            {s.intro && <Html as="p" className="mb-4 [&_strong]:text-ink" html={s.intro} />}
            {s.stats && (
              <div className="mb-4 grid gap-3 sm:grid-cols-3">
                {s.stats.map((st) => (
                  <div key={st.label} className="rounded-2xl bg-dark px-5 py-4 text-white">
                    <span className="block font-head text-[26px] leading-tight font-bold text-pink">{st.value}</span>
                    <span className="text-[13px] text-white/70">{st.label}</span>
                  </div>
                ))}
              </div>
            )}
            {s.items && (
              <List className={s.ordered ? "numbered" : "bullets"}>
                {s.items.map((i) => (
                  <Html key={i} as="li" html={i} />
                ))}
              </List>
            )}
            {s.outro && <Html as="p" className="mt-4 [&_strong]:text-ink" html={s.outro} />}
          </Block>
        );
      })}

      <Block title="Local das aulas">
        <p>
          <strong className="font-head text-ink">{ADDRESS.place}</strong>
          <br />
          {ADDRESS.street}
          <br />
          {ADDRESS.rooms} · {ADDRESS.city}
        </p>
        <a href={MAPS_LINK} target="_blank" rel="noopener" className="mt-3 inline-block font-head text-[13px] font-semibold text-pink hover:underline">
          Ver no mapa →
        </a>
      </Block>
    </div>
  );
}
