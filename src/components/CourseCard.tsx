import { Link } from "react-router-dom";
import { brl, courseLink, DEFAULT_PRICE, installmentValue, INSTALLMENTS, type Course } from "../data/courses";
import Html from "./Html";
import { Arrow } from "./ui";

export default function CourseCard({ course, featured, tag }: { course: Course; featured?: boolean; tag?: string }) {
  const price = course.price ?? DEFAULT_PRICE;
  const to = courseLink(course);

  return (
    <Link
      to={to}
      data-tilt
      className="group relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-[var(--shadow-card)] ring-1 ring-black/5 transition-[transform,translate,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-20px_rgba(2,22,17,.4)]"
      style={{ transitionTimingFunction: "var(--ease-out-expo)" }}
    >
      <div className={`relative overflow-hidden bg-dark ${featured ? "aspect-[16/10] md:aspect-[16/9]" : "aspect-[16/11]"}`}>
        <img
          src={course.page.heroImage ?? course.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
          style={{ transitionTimingFunction: "var(--ease-out-expo)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/10 to-transparent" />
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-white/90 px-3 py-1 font-head text-[11px] font-semibold text-dark backdrop-blur">
            {course.hours.split(" (")[0]}
          </span>
          <span className="rounded-full bg-pink px-3 py-1 font-head text-[11px] font-semibold text-white">Presencial</span>
          {tag && (
            <span className="rounded-full bg-cyan px-3 py-1 font-head text-[11px] font-semibold text-dark">{tag}</span>
          )}
        </div>
        <Html
          as="h3"
          html={course.title}
          className={`absolute inset-x-5 bottom-4 font-head leading-[1.05] font-bold tracking-[-.01em] text-white uppercase [text-shadow:0_2px_16px_rgba(0,0,0,.35)] ${
            featured ? "text-[26px] md:text-[34px]" : "text-[22px]"
          }`}
        />
      </div>

      <div className="flex flex-1 flex-col gap-5 p-5 md:p-6">
        {course.subtitle && <p className="text-[14px] text-muted">{course.subtitle}</p>}
        <div className="mt-auto flex items-end justify-between gap-3">
          <div className="leading-tight">
            <span className="block text-[12px] text-muted">{INSTALLMENTS}x de</span>
            <span className="font-head text-[22px] font-bold text-ink">{brl(installmentValue(price))}</span>
            <span className="block text-[12px] text-muted">ou {brl(price)} à vista</span>
          </div>
        </div>
        <span className="btn btn-primary btn-block">
          <span className="relative">Quero me inscrever</span>
          <Arrow />
        </span>
      </div>
    </Link>
  );
}
