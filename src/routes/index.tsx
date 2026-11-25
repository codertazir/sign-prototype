import { createFileRoute } from "@tanstack/react-router";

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

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b-2 border-foreground bg-brand">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="flex items-center gap-3">
            <img src="/menu/Sign-Logo.webp" alt="Sign logo" width={44} height={44} className="h-11 w-11 object-contain" />
            <span className="font-display text-2xl uppercase tracking-wide">Sign Burger</span>
          </a>
          <nav className="hidden gap-6 text-sm font-semibold uppercase sm:flex">
            <a href="#menu" className="hover:text-primary">Menu</a>
            <a href="#story" className="hover:text-primary">Story</a>
            <a href="#branches" className="hover:text-primary">Branches</a>
          </nav>
          <a href="#branches" className="shrink-0 rounded-full bg-foreground px-4 py-2 text-sm font-bold text-background">Find us</a>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden bg-brand">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="mb-4 inline-block rounded-full border-2 border-foreground px-3 py-1 text-xs font-bold uppercase">Fresh • Affordable • Riyadh-born</p>
            <h1 className="font-display text-6xl uppercase leading-[0.9] md:text-8xl">
              Life is better with a <span className="text-primary">fresh burger</span> on hand
            </h1>
            <p className="mt-6 max-w-md text-lg">Signature meals from just <strong>24 SR</strong>. Made fresh, served fast, at branches across the Kingdom.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#menu" className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-[4px_4px_0_var(--foreground)]">See the menu</a>
              <a href="#branches" className="rounded-full border-2 border-foreground px-6 py-3 font-bold">Nearest branch</a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-6 rounded-full bg-primary/90" />
            <img src="/menu/3.png" alt="Sign Beef Meal" width={600} height={600} fetchPriority="high" className="relative mx-auto aspect-square w-full max-w-lg object-contain" />
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y-2 border-foreground bg-foreground py-3 text-background">
        <p className="whitespace-nowrap font-display text-xl uppercase tracking-widest">
          {Array(8).fill("Fresh beef • Crispy chicken • Golden fries • ").join("")}
        </p>
      </div>

      <section id="menu" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-5xl uppercase md:text-6xl">Featured menu</h2>
        <p className="mt-2 text-muted-foreground">Prices in Saudi Riyal. Calories shown per item.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {menu.map((m) => (
            <article key={m.name} className="relative rounded-2xl border-2 border-foreground bg-card p-5 shadow-[6px_6px_0_var(--foreground)]">
              {m.tag && <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase text-primary-foreground">{m.tag}</span>}
              <div className="aspect-[4/3] rounded-xl bg-muted">
                <img src={`/menu/${m.img}`} alt={m.name} loading="lazy" width={400} height={300} className="h-full w-full object-contain p-2" />
              </div>
              <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0">
                  <h3 className="text-lg font-extrabold">{m.name}</h3>
                  <p className="text-sm text-muted-foreground">{m.note ? `${m.note} · ` : ""}{m.kcal} kcal</p>
                </div>
                <span className="shrink-0 rounded-lg bg-brand px-3 py-1 font-display text-xl">{m.price} SR</span>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          {extras.map((e) => (
            <span key={e.name} className="rounded-full border-2 border-foreground px-4 py-2 font-semibold">
              {e.name} · {e.price} SR{e.kcal ? ` · ${e.kcal} kcal` : ""}
            </span>
          ))}
        </div>
      </section>

      <section id="story" className="bg-secondary text-secondary-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="font-display text-5xl uppercase text-brand md:text-6xl">The Sign story</h2>
            <p className="mt-6 text-lg leading-relaxed opacity-90">
              It began as a mere idea. Through determination, Abeer Al Rajhi turned that idea into a reality — and made people feel part of its journey. Today, Sign stands as one of the premier burger spots in Riyadh, built on high value in taste, freshness, affordability and experience.
            </p>
          </div>
          <div className="grid gap-4">
            <div className="rounded-2xl bg-brand p-6 text-foreground">
              <h3 className="font-display text-2xl uppercase">Vision</h3>
              <p className="mt-1">To be the leading burger brand in all aspects.</p>
            </div>
            <div className="rounded-2xl bg-primary p-6 text-primary-foreground">
              <h3 className="font-display text-2xl uppercase">Mission</h3>
              <p className="mt-1">To offer a fresh meal that exceeds the customer experience.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="branches" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-5xl uppercase md:text-6xl">Our branches</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {branches.map((b) => (
            <span key={b} className="rounded-full bg-muted px-3 py-1 text-sm font-semibold">{b}</span>
          ))}
        </div>
        <div className="mt-8 overflow-hidden rounded-2xl border-2 border-foreground">
          <iframe
            title="Sign branches map"
            src="https://www.google.com/maps/d/embed?mid=1plxuzgxaG1m8l50KjAsupJlSD2Hisjo&ehbc=2E312F&noprof=1"
            className="h-[480px] w-full"
            loading="lazy"
          />
        </div>
        <a
          href="https://maps.app.goo.gl/JW9acCs4c49NVimB7"
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-block rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground"
        >
          Get directions on Google Maps
        </a>
      </section>

      <footer className="border-t-2 border-foreground bg-brand">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm font-semibold">
          <span className="font-display text-xl uppercase">Sign Burger</span>
          <span>© {new Date().getFullYear()} Sign. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
