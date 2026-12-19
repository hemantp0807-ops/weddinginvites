import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const TARGETS = ".section-heading,.feature-card,.cta-section>*,footer,.templates-intro>*,.template-card,.editor-form>*";

// Animates each element the first time it scrolls into view.
export default function Effects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new WeakSet();
    const io = new IntersectionObserver((entries) =>
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        io.unobserve(e.target);
        e.target.animate(
          [{ opacity: 0, transform: "translateY(40px) scale(.96)" }, { opacity: 1, transform: "none" }],
          { duration: 700, delay: i * 110, easing: "ease-out", fill: "backwards" });
      }));
    const scan = () => document.querySelectorAll(TARGETS).forEach((el) => {
      if (!seen.has(el)) { seen.add(el); io.observe(el); }
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [pathname]);
  return null;
}
