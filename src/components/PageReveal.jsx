import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function PageReveal({ children }) {
  const scope = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo(".reveal-item", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: "power3.out" });
    }, scope);
    return () => context.revert();
  }, []);

  return <div ref={scope}>{children}</div>;
}