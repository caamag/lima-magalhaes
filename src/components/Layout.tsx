import { useEffect, useRef } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import FloatingCta from "./FloatingCta";
import { findCourse } from "../data/courses";
import { useMotion } from "../hooks/useMotion";

function useScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    // espera o próximo frame para o conteúdo da nova rota existir
    requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }));
  }, [pathname, hash]);
}

export default function Layout() {
  const { pathname, search } = useLocation();
  useScrollToHash();
  useMotion();
  const first = useRef(true);
  useEffect(() => {
    first.current = false;
  }, []);

  // Links antigos de modal (?curso=id) agora vão para a página do curso
  const legacy = findCourse(new URLSearchParams(search).get("curso"));
  if (legacy) return <Navigate to={`/cursos/${legacy.id}`} replace />;

  return (
    <>
      {/* faixa rosa que atravessa a tela na troca de página (não bloqueia o conteúdo) */}
      {!first.current && (
        <div key={`wipe-${pathname}`} aria-hidden className="route-wipe pointer-events-none fixed inset-0 z-[80] bg-pink" />
      )}
      <Header />
      <main key={pathname} className="page-enter">
        <Outlet />
      </main>
      <Footer />
      <FloatingCta />
    </>
  );
}
