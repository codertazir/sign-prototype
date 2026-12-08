import { createFileRoute } from "@tanstack/react-router";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sign Burger — Fresh Burgers in Saudi Arabia" },
      { name: "description", content: "Fresh, affordable burgers from Sign. Meals from 24 SR across branches in Riyadh, Dammam, Buraidah, Hail and more." },
    ],
  }),
  component: Index,
});

const menu = [
  { name: "Sign Beef Meal", price: 24, kcal: 917, img: "3.png", tag: "Signature" },
  { name: "Sign Chicken Meal", price: 24, kcal: 827, img: "1.png" },
  { name: "Sign Spicy Chicken Meal", price: 24, kcal: 827, img: "2.png", tag: "Hot" },
  { name: "Box (4)", note: "4 Burgers & 4 Fries", price: 88, kcal: 3488, img: "Box-of-4.png" },
  { name: "Box (6)", note: "6 Burgers & 6 Fries", price: 132, kcal: 5232, img: "Box-of-6.png", tag: "Share" },
  { name: "Sign Morning Box", price: 22, kcal: 864, img: "Sign-Morning-Box.png" },
  { name: "Sign Falafel Meal", price: 12, kcal: 471, img: "Sign-Falafel-Meal.png" },
  { name: "Sign Halloumi Meal", price: 14, kcal: 393, img: "Sign-Halloumi-Meal.png" },
  { name: "Sign Fries", price: 7, kcal: 307, img: "Sign-Fries-new.png" },
  { name: "Sign Ice Cream", price: 10, kcal: 595, img: "sign-ice-cream-1.png" },
];
const extras = [
  { name: "Sign Bites", price: 12, kcal: 440 },
  { name: "Sign Sauce", price: 3, kcal: 165 },
  { name: "Soft Drinks", price: 6 },
];
const branches = ["Nasser Rd", "Western Ring", "Buraidah", "Alrimal", "Hail", "Aljamiah", "Alshawqiah", "Almatal", "Alhamadaniyah", "Obhour"];

const navIds = ["menu", "story", "branches"];

const TICKER = "Fresh beef • Crispy chicken • Golden fries • Spicy kick • Melty cheese • Soft buns • Signature sauce • Made to order • ";

/** Fades its children up the first time they scroll into view. */
function Reveal({
  children,
  delay = 0,
  className = "",
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    setArmed(true);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={armed ? `reveal${shown ? " is-visible" : ""} ${className}` : className}
      style={delay ? { ...style, transitionDelay: `${delay}ms` } : style}
    >
      {children}
    </div>
  );
}

const navItems = [
  { id: "menu", label: "Menu" },
  { id: "story", label: "Story" },
  { id: "branches", label: "Branches" },
];

/** Tracks which page section sits in the middle of the viewport. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else if (entry.target.id === ids[0] && entry.boundingClientRect.top > 0) setActive(null);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

function Index() {
  const active = useActiveSection(navIds);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b-2 border-foreground bg-brand">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="flex items-center gap-3 transition-transform duration-300 hover:scale-[1.03]">
            <img src="/menu/Sign-Logo.webp" alt="Sign logo" width={44} height={44} className="h-11 w-11 object-contain" />
          </a>
          <nav className="hidden gap-6 text-sm font-semibold uppercase sm:flex">
            {navItems.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                aria-current={active === n.id ? "true" : undefined}
                className={`nav-link${active === n.id ? " is-active" : ""}`}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a href="#branches" className="shrink-0 rounded-full bg-foreground px-4 py-2 text-sm font-bold text-background transition-transform duration-200 hover:-translate-y-0.5">Find us</a>
        </div>
      </header>

      <section id="top" className="hero-section relative flex min-h-[calc(100svh-70px)] flex-col overflow-hidden bg-brand">
        <div className="hero-content mx-auto grid w-full max-w-6xl flex-1 items-center gap-8 px-5 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="hero-in mb-4 inline-block rounded-full border-2 border-foreground px-3 py-1 text-xs font-bold uppercase">Fresh • Affordable • Riyadh-born</p>
            <h1 className="hero-in font-display text-6xl uppercase leading-[0.9] md:text-8xl" style={{ animationDelay: "90ms" }}>
              Life is better with a <span className="text-primary">fresh burger</span> on hand
            </h1>
            <p className="hero-in mt-6 max-w-md text-lg" style={{ animationDelay: "180ms" }}>Signature meals from just <strong>24 SR</strong>. Made fresh, served fast, at branches across the Kingdom.</p>
            <div className="hero-in mt-8 flex flex-wrap gap-3" style={{ animationDelay: "270ms" }}>
              <a href="#menu" className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-[4px_4px_0_var(--foreground)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--foreground)]">See the menu</a>
              <a href="#branches" className="rounded-full border-2 border-foreground px-6 py-3 font-bold transition-transform duration-200 hover:-translate-y-0.5">Nearest branch</a>
            </div>
          </div>
          <div className="hero-in relative" style={{ animationDelay: "200ms" }}>
            <div className="float-soft absolute inset-6 rounded-full bg-primary/90" style={{ animationDuration: "9s" }} />
            <img src="/menu/3.png" alt="Sign Beef Meal" width={600} height={600} fetchPriority="high" className="float-soft relative mx-auto aspect-square w-full max-w-lg object-contain" />
          </div>
        </div>

        <a
          href="#menu"
          className="scroll-hint mx-auto mb-5 flex flex-col items-center gap-1 text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/70 transition-colors duration-300 hover:text-foreground"
        >
          <span>Scroll</span>
          <span aria-hidden="true" className="scroll-hint-arrow text-lg leading-none">
            ↓
          </span>
        </a>
      </section>

      <div className="marquee overflow-hidden border-y-2 border-foreground bg-foreground py-3 text-background">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <p
              key={copy}
              aria-hidden={copy === 1}
              className="shrink-0 whitespace-nowrap font-display text-xl uppercase tracking-widest"
            >
              {Array(8).fill(TICKER).join("")}
            </p>
          ))}
        </div>
      </div>

      <section id="menu" className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <h2 className="font-display text-5xl uppercase md:text-6xl">Featured menu</h2>
          <p className="mt-2 text-muted-foreground">Prices in Saudi Riyal. Calories shown per item.</p>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {menu.map((m, i) => (
            <Reveal key={m.name} delay={(i % 3) * 90} className="h-full">
              <article className="group relative h-full rounded-2xl border-2 border-foreground bg-card p-5 shadow-[6px_6px_0_var(--foreground)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[10px_10px_0_var(--foreground)]">
                {m.tag && <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase text-primary-foreground">{m.tag}</span>}
                <div className="aspect-[4/3] rounded-xl bg-muted">
                  <img src={`/menu/${m.img}`} alt={m.name} loading="lazy" width={400} height={300} className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.06]" />
                </div>
                <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                  <div className="min-w-0">
                    <h3 className="text-lg font-extrabold">{m.name}</h3>
                    <p className="text-sm text-muted-foreground">{m.note ? `${m.note} · ` : ""}{m.kcal} kcal</p>
                  </div>
                  <span className="shrink-0 rounded-lg bg-brand px-3 py-1 font-display text-xl transition-transform duration-300 group-hover:scale-110">{m.price} SR</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <div className="mt-10 flex flex-wrap gap-3">
            {extras.map((e) => (
              <span key={e.name} className="rounded-full border-2 border-foreground px-4 py-2 font-semibold transition duration-200 hover:-translate-y-0.5 hover:bg-brand">
                {e.name} · {e.price} SR{e.kcal ? ` · ${e.kcal} kcal` : ""}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      <nav
        aria-label="Menu shortcuts"
        aria-hidden={active !== "menu"}
        inert={active !== "menu"}
        data-visible={active === "menu"}
        className="menu-shortcuts fixed bottom-5 left-1/2 z-30 -translate-x-1/2 sm:hidden"
      >
        <div className="flex max-w-[calc(100vw-24px)] items-center gap-1 rounded-full border-2 border-foreground bg-background/95 p-1.5 shadow-[3px_3px_0_var(--foreground)] backdrop-blur-md">
          <a href="#story" className="whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold uppercase transition-colors duration-200 hover:bg-brand">↓ Skip menu</a>
          <span aria-hidden="true" className="h-5 w-px bg-foreground/30" />
          <a href="#top" className="whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold uppercase transition-colors duration-200 hover:bg-brand">↑ Back to top</a>
        </div>
      </nav>

      <section id="story" className="bg-secondary text-secondary-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <h2 className="font-display text-5xl uppercase text-brand md:text-6xl">The Sign story</h2>
            <p className="mt-6 text-lg leading-relaxed opacity-90">
              It began as a mere idea. Through determination, Abeer Al Rajhi turned that idea into a reality — and made people feel part of its journey. Today, Sign stands as one of the premier burger spots in Riyadh, built on high value in taste, freshness, affordability and experience.
            </p>
          </Reveal>
          <div className="grid gap-4">
            <Reveal delay={90}>
              <div className="rounded-2xl bg-brand p-6 text-foreground transition-transform duration-300 hover:-translate-y-1">
                <h3 className="font-display text-2xl uppercase">Vision</h3>
                <p className="mt-1">To be the leading burger brand in all aspects.</p>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="rounded-2xl bg-primary p-6 text-primary-foreground transition-transform duration-300 hover:-translate-y-1">
                <h3 className="font-display text-2xl uppercase">Mission</h3>
                <p className="mt-1">To offer a fresh meal that exceeds the customer experience.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="branches" className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <h2 className="font-display text-5xl uppercase md:text-6xl">Our branches</h2>
        </Reveal>
        <Reveal delay={90}>
          <div className="mt-6 flex flex-wrap gap-2">
            {branches.map((b) => (
              <span key={b} className="rounded-full bg-muted px-3 py-1 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 hover:bg-brand">{b}</span>
            ))}
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="mt-8 overflow-hidden rounded-2xl border-2 border-foreground">
            <iframe
              title="Sign branches map"
              src="https://www.google.com/maps/d/embed?mid=1plxuzgxaG1m8l50KjAsupJlSD2Hisjo&ehbc=2E312F&noprof=1"
              className="h-[480px] w-full"
              loading="lazy"
            />
          </div>
        </Reveal>
        <Reveal delay={200}>
          <a
            href="https://maps.app.goo.gl/JW9acCs4c49NVimB7"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5"
          >
            Get directions on Google Maps
          </a>
        </Reveal>
      </section>

      <footer className="border-t-2 border-foreground bg-brand">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm font-semibold">
          <a href="#top" aria-label="Back to top" className="transition-transform duration-300 hover:scale-[1.03]">
            <img src="/menu/Sign-Logo.webp" alt="Sign logo" width={44} height={44} loading="lazy" className="h-11 w-11 object-contain" />
          </a>
          <span>© {new Date().getFullYear()} Sign. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
