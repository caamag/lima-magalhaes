import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";

/* ---------------- Ícones ---------------- */
export const Arrow = ({ className = "arrow" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const WhatsIcon = ({ className = "size-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path
      fill="currentColor"
      d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.4 4.8 5-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.3-.4.7-1.2.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.2Z"
    />
  </svg>
);

export const Check = ({ className = "size-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

/* ---------------- CTA ---------------- */
type CtaProps = {
  to?: string;
  href?: string;
  children?: ReactNode;
  variant?: "primary" | "ghost" | "outline" | "dark" | "yellow" | "white";
  size?: "sm" | "md" | "lg";
  block?: boolean;
  icon?: "arrow" | "whats" | "none";
  className?: string;
  style?: CSSProperties;
};

/** Botão de conversão. Link interno (`to`) ou externo (`href`, abre em nova aba). */
export function Cta({
  to,
  href,
  children = "Quero me inscrever",
  variant = "primary",
  size = "md",
  block,
  icon = "arrow",
  className = "",
  style,
}: CtaProps) {
  const cls = `btn btn-${variant} ${size === "lg" ? "btn-lg" : size === "sm" ? "btn-sm" : ""} ${block ? "btn-block" : ""} ${className}`;
  const content = (
    <>
      {icon === "whats" && <WhatsIcon className="size-[18px] shrink-0" />}
      <span className="relative">{children}</span>
      {icon === "arrow" && <Arrow />}
    </>
  );
  if (href)
    return (
      <a href={href} target="_blank" rel="noopener" className={cls} style={style}>
        {content}
      </a>
    );
  return (
    <Link to={to ?? "/#cursos"} className={cls} style={style}>
      {content}
    </Link>
  );
}

/* ---------------- Título palavra a palavra ---------------- */
type SplitProps = {
  lines: (string | { text: string; className?: string })[];
  mode?: "load" | "scroll";
  className?: string;
  as?: "h1" | "h2" | "p";
  style?: CSSProperties;
};

export function SplitWords({ lines, mode = "scroll", className = "", as: Tag = "h2", style }: SplitProps) {
  let wi = 0;
  return (
    <Tag
      className={`split split-${mode} ${className}`}
      data-reveal={mode === "scroll" ? "split" : undefined}
      style={style}
    >
      {lines.map((line, li) => {
        const { text, className: lc } = typeof line === "string" ? { text: line, className: "" } : line;
        return (
          <span key={li} className={`block ${lc ?? ""}`}>
            {text.split(" ").map((word, i) => (
              <span key={i} className="w">
                <span style={{ "--wi": wi++ } as CSSProperties}>{word}</span>
                {" "}
              </span>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}

/* ---------------- Faixa infinita ---------------- */
export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = (hidden?: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center gap-6 pr-6 font-head text-sm font-semibold tracking-[.08em] whitespace-nowrap uppercase md:text-base">
          {t}
          <span className="text-[10px] opacity-70">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden py-4 ${className}`}>
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}

/* ---------------- Cabeçalho de seção ---------------- */
export function SectionHead({
  eyebrow,
  title,
  accent,
  text,
  light,
  center,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  text?: ReactNode;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`max-w-[720px] ${center ? "mx-auto text-center" : ""}`}>
      <span data-reveal className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
        {eyebrow}
      </span>
      <h2 data-reveal style={{ "--reveal-delay": "80ms" } as CSSProperties} className={`section-title mt-5 ${light ? "!text-white" : ""}`}>
        {title} {accent && <span className="accent">{accent}</span>}
      </h2>
      {text && (
        <p data-reveal style={{ "--reveal-delay": "160ms" } as CSSProperties} className={`lead mt-5 ${light ? "!text-white/70" : ""}`}>
          {text}
        </p>
      )}
    </div>
  );
}

/* ---------------- Título letra a letra ---------------- */
type LettersProps = {
  lines: (string | { text: string; className?: string })[];
  mode?: "load" | "scroll";
  className?: string;
  as?: "h1" | "h2" | "p";
  style?: CSSProperties;
};

/** Cada letra entra girando/desfocada; no hero, as letras se espalham conforme o scroll (--hp). */
export function SplitLetters({ lines, mode = "load", className = "", as: Tag = "h1", style }: LettersProps) {
  let ci = 0;
  const label = lines.map((l) => (typeof l === "string" ? l : l.text)).join(" ");
  return (
    <Tag
      className={`letters letters-${mode} ${className}`}
      data-reveal={mode === "scroll" ? "split" : undefined}
      aria-label={label}
      style={style}
    >
      {lines.map((line, li) => {
        const { text, className: lc } = typeof line === "string" ? { text: line, className: "" } : line;
        return (
          <span key={li} className={`block ${lc ?? ""}`} aria-hidden="true">
            {text.split(" ").map((word, wi) => (
              <span key={wi}>
                <span className="lw">
                  {Array.from(word).map((ch, k) => {
                    const n = ci++;
                    return (
                      <span
                        key={k}
                        className="ch"
                        style={{ "--ci": n, "--dx": ((n * 37) % 9) / 4 - 1, "--dy": ((n * 53) % 7) / 3 - 1 } as CSSProperties}
                      >
                        {ch}
                      </span>
                    );
                  })}
                </span>{" "}
              </span>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}

/* ---------------- Texto que acende com o scroll ---------------- */
export function ScrollText({ text, highlight = [], className = "" }: { text: string; highlight?: string[]; className?: string }) {
  const words = text.split(" ");
  return (
    <p data-scroll-progress className={`scroll-text ${className}`} style={{ "--n": words.length } as CSSProperties}>
      {words.map((w, i) => (
        <span key={i} className={`sw ${highlight.some((h) => w.toLowerCase().startsWith(h)) ? "text-pink" : ""}`} style={{ "--wi": i } as CSSProperties}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
