"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Orbit,
  Sparkles,
  Telescope,
} from "lucide-react";

import ceres from "@/assets/images/dwarf-planets/ceres.jpg";
import pluto from "@/assets/images/dwarf-planets/pluto.jpg";

import { useLanguage } from "@/lib/i18n/context";
import { getLocalizedDwarfPlanetsData } from "@/lib/i18n/data";

export default function DwarfPlanetsPage() {
  const { locale, dict, isRtl } = useLanguage();
  const { dwarfPlanets, facts, timeline } = getLocalizedDwarfPlanetsData(locale);

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      {/* AMBIENT BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[10%] top-[5%] h-[420px] w-[420px] rounded-full bg-primary/10 blur-[150px]" />
        <div className="absolute right-[0%] top-[25%] h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-[170px]" />
        <div className="absolute bottom-[-15%] left-[30%] h-[500px] w-[500px] rounded-full bg-indigo-500/10 blur-[170px]" />
        <div className="absolute inset-0 opacity-[0.14] [background-image:radial-gradient(circle_at_1px_1px,_white_1px,_transparent_0)] [background-size:75px_75px]" />
      </div>

      {/* HERO */}
      <section className="relative flex min-h-screen items-center px-6 pb-20 pt-32 lg:px-12">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          {/* HERO TEXT */}
          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 backdrop-blur-xl">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-foreground-muted">
                {isRtl ? "بعيدة • جليدية • غامضة" : "Distant • Icy • Mysterious"}
              </span>
            </div>

            <h1 className="max-w-3xl font-display text-6xl font-semibold leading-[1.05] tracking-[-0.055em] md:text-7xl lg:text-8xl">
              {dict.solarSystem.dwarfPlanetsPage.title}
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-foreground-secondary md:text-lg">
              {dict.solarSystem.dwarfPlanetsPage.subtitle}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="#worlds"
                className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition-transform duration-300 hover:scale-[1.03]"
              >
                {isRtl ? "استكشف العوالم" : "Explore the Worlds"}
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
              </Link>

              <Link
                href="#definition"
                className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 text-sm text-foreground-secondary backdrop-blur-xl transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                {isRtl
                  ? "ما الذي يميّز الكوكب القزم؟"
                  : "What Makes a Dwarf Planet?"}
              </Link>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto h-[540px] w-full max-w-[620px]">
            <div className="absolute left-1/2 top-1/2 h-[470px] w-[620px] -translate-x-1/2 -translate-y-1/2 rotate-[-15deg] rounded-[50%] border border-white/[0.05]" />
            <div className="absolute left-1/2 top-1/2 h-[360px] w-[530px] -translate-x-1/2 -translate-y-1/2 rotate-[-15deg] rounded-[50%] border border-white/[0.035]" />
            <div className="absolute left-1/2 top-1/2 h-[250px] w-[400px] -translate-x-1/2 -translate-y-1/2 rotate-[-15deg] rounded-[50%] border border-primary/[0.08]" />
            <div className="absolute right-[15%] top-[17%] h-[220px] w-[220px] rounded-full bg-primary/15 blur-[100px]" />

            {/* Pluto */}
            <div className="absolute right-[5%] top-1/2 z-10 h-[320px] w-[320px] -translate-y-1/2 overflow-hidden rounded-full border border-white/10 shadow-[0_0_120px_rgba(120,90,255,0.2)] md:h-[390px] md:w-[390px]">
              <Image
                src={pluto}
                alt={isRtl ? "كوكب بلوتو القزم" : "Pluto dwarf planet"}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 320px, 390px"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/50" />

              <div className="absolute bottom-6 left-25 z-20 rounded-full border border-white/10 bg-black/50 px-4 py-2.5 backdrop-blur-xl">
                <p className="text-[9px] uppercase tracking-[0.28em] text-white/50">
                  {isRtl ? "عالمٌ مختار" : "Featured World"}
                </p>

                <p className="mt-1 font-display text-sm font-medium text-white">
                  {isRtl ? "بلوتو" : "Pluto"}
                </p>
              </div>
            </div>

            <div className="absolute left-[3%] top-[15%] z-20 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 backdrop-blur-xl">
              <p className="text-[9px] uppercase tracking-[0.25em] text-white/40">
                {isRtl ? "الموقع" : "Distance"}
              </p>

              <p className="mt-1 text-sm text-white/90">
                {isRtl ? "خلف مدار نبتون" : "Beyond Neptune"}
              </p>
            </div>

            <div className="absolute bottom-[12%] left-[12%] z-20 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 backdrop-blur-xl">
              <p className="text-[9px] uppercase tracking-[0.25em] text-white/40">
                {isRtl ? "الفترة المدارية" : "Orbital Period"}
              </p>

              <p className="mt-1 text-sm text-white/90">
                {isRtl ? "248 سنة" : "248 years"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section id="definition" className="px-6 py-28 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {facts.map((fact) => {
            const Icon = fact.icon;

            return (
              <div
                key={fact.title}
                className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.025] p-7 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:bg-white/[0.045]"
              >
                <div className="absolute end-[-50px] top-[-50px] h-40 w-40 rounded-full bg-primary/10 blur-3xl transition-all duration-500 group-hover:bg-primary/20" />

                <div className="relative">
                  <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>

                  <h3 className="font-display text-xl">{fact.title}</h3>

                  <p className="mt-4 text-sm leading-7 text-foreground-muted">
                    {fact.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FIVE WORLDS */}
      <section id="worlds" className="px-6 py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-primary">
                {isRtl ? "العوالم الخمسة" : "The Five Worlds"}
              </p>

              <h2 className="font-display text-4xl tracking-[-0.04em] md:text-5xl">
                {dict.solarSystem.dwarfPlanetsPage.listTitle}
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-foreground-muted">
              {isRtl
                ? "تكشف الكواكب القزمة الخمسة المعترف بها رسمياً مدى تنوّع أطراف مجموعتنا الشمسية."
                : "Five officially recognized dwarf planets reveal just how diverse the outer Solar System can be."}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {dwarfPlanets.map((planet) => (
              <DwarfPlanetCard
                key={planet.name}
                planet={planet}
                isRtl={isRtl}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CERES SPECIAL SECTION */}
      <section className="px-6 py-28 lg:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_0.9fr]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/[0.08]">
            <Image
              src={ceres}
              alt={isRtl ? "كوكب سيريس القزم" : "Ceres dwarf planet"}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-white/5" />

            <div className="absolute bottom-6 start-6 rounded-full border border-white/10 bg-black/40 px-4 py-2 backdrop-blur-xl">
              <p className="text-[9px] uppercase tracking-[0.25em] text-white/60">
                {isRtl ? "الكوكب القزم رقم 1" : "Dwarf Planet No. 1"}
              </p>
            </div>
          </div>

          <div>
            <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-primary">
              {isRtl ? "الاستثناء الفريد" : "The Exception"}
            </p>

            <h2 className="font-display text-4xl tracking-[-0.04em] md:text-5xl">
              {isRtl ? (
                <>
                  سيريس
                  <br />
                  بين العوالم الداخلية.
                </>
              ) : (
                <>
                  Ceres
                  <br />
                  between the worlds.
                </>
              )}
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-8 text-foreground-secondary">
              {isRtl
                ? "يتميّز سيريس بين الكواكب القزمة الخمسة المعترف بها؛ فبينما تقع سائرها في أطراف النظام الشمسي السحيقة، يدور سيريس داخل حزام الكويكبات بين المريخ والمشتري."
                : "Ceres is unique among the five recognized dwarf planets. While the others inhabit the distant outer Solar System, Ceres lives inside the asteroid belt between Mars and Jupiter."}
            </p>

            <div className="mt-9 grid max-w-lg grid-cols-2 gap-3">
              <Stat
                label={isRtl ? "القطر" : "Diameter"}
                value={isRtl ? "≈ 940 كم" : "≈940 km"}
              />
              <Stat
                label={isRtl ? "المدار" : "Orbit"}
                value={isRtl ? "4.6 سنوات" : "4.6 years"}
              />
              <Stat
                label={isRtl ? "الموقع" : "Location"}
                value={isRtl ? "حزام الكويكبات" : "Asteroid Belt"}
              />
              <Stat
                label={isRtl ? "الاكتشاف" : "Discovery"}
                value="1801"
              />
            </div>
          </div>
        </div>
      </section>

      {/* KUIPER BELT */}
      <section className="relative overflow-hidden px-6 py-32 lg:px-12">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-white/[0.035] rotate-[-10deg]" />
        <div className="absolute left-1/2 top-1/2 h-[470px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-white/[0.035] rotate-[-10deg]" />
        <div className="absolute left-1/2 top-1/2 h-[340px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-primary/[0.08] rotate-[-10deg]" />

        <div className="relative mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-primary">
            {isRtl ? "التخوم الخارجية" : "The Outer Frontier"}
          </p>

          <h2 className="font-display text-4xl leading-tight tracking-[-0.04em] md:text-6xl">
            {isRtl ? (
              <>
                خلف مدار نبتون،
                <br />
                تتبدّل ملامح النظام الشمسي.
              </>
            ) : (
              <>
                Beyond Neptune,
                <br />
                the Solar System changes.
              </>
            )}
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-foreground-secondary">
            {isRtl
              ? "حزام كايبر منطقةٌ شاسعة من الأجرام الجليدية خلف نبتون، وهو موطن بلوتو وهاوميا وماكيماكي وأجرامٍ أخرى لا تُحصى."
              : "The Kuiper Belt is a vast region of icy bodies beyond Neptune. It is home to Pluto, Haumea, Makemake, and countless smaller objects."}
          </p>

          <div className="mt-12 flex justify-center">
            <div className="relative flex h-24 w-24 items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-primary/15 blur-3xl" />

              <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-primary/20 bg-primary/[0.08]">
                <Orbit className="h-6 w-6 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="px-6 py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-primary">
              {isRtl ? "تطوّر التصنيف الفلكي" : "A Changing Definition"}
            </p>

            <h2 className="font-display text-4xl tracking-[-0.04em] md:text-5xl">
              {dict.solarSystem.dwarfPlanetsPage.timelineTitle}
            </h2>
          </div>

          <div className="relative">
            <div className="absolute start-[15px] top-0 hidden h-full w-px bg-gradient-to-b from-primary/50 via-white/10 to-transparent md:block" />

            <div className="space-y-5">
              {timeline.map((item) => (
                <div
                  key={item.year}
                  className="grid gap-6 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-6 backdrop-blur-xl md:grid-cols-[110px_1fr] md:ps-10"
                >
                  <div className="font-display text-2xl text-primary/80">
                    {item.year}
                  </div>

                  <div>
                    <h3 className="font-display text-xl">{item.title}</h3>

                    <p className="mt-3 max-w-3xl text-sm leading-7 text-foreground-secondary">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-32 pt-16 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/[0.08] bg-white/[0.025] px-7 py-16 text-center backdrop-blur-xl md:px-12 md:py-24">
          <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/15 blur-[110px]" />

          <div className="relative">
            <div className="mx-auto mb-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
              <Telescope className="h-5 w-5 text-primary" />
            </div>

            <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-primary">
              {isRtl ? "واصل الاستكشاف" : "Keep Exploring"}
            </p>

            <h2 className="mx-auto max-w-3xl font-display text-4xl leading-tight tracking-[-0.04em] md:text-6xl">
              {isRtl
                ? "لا تزال هناك عوالمُ تنتظر من يكتشفها في أعماق الفضاء."
                : "There are still worlds waiting in the dark."}
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-foreground-secondary">
              {isRtl
                ? "استكشف الكواكب والأقمار والكويكبات والمذنبات التي تشكّل جوارنا الكوني المدهش."
                : "Explore the planets, moons, asteroids, and comets that make our cosmic neighborhood endlessly fascinating."}
            </p>

            <Link
              href="/solarSystem"
              className="group mt-9 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.05] px-6 py-3 text-sm text-white transition-all duration-300 hover:bg-white/[0.09]"
            >
              {isRtl ? "استكشف المجموعة الشمسية" : "Explore the Solar System"}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function DwarfPlanetCard({
  planet,
  isRtl,
}: {
  planet: {
    name: string;
    type: string;
    region: string;
    diameter: string;
    year: string;
    description: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    image: any;
  };
  isRtl: boolean;
}) {
  return (
    <article className="group overflow-hidden rounded-[1.7rem] border border-white/[0.07] bg-white/[0.025] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/[0.12]">
      <div className="relative h-[280px] overflow-hidden">
        <Image
          src={planet.image}
          alt={planet.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

        <div className="absolute start-5 top-5 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 backdrop-blur-xl">
          <span className="text-[9px] uppercase tracking-[0.2em] text-white/60">
            {planet.region}
          </span>
        </div>

        <div className="absolute bottom-5 start-5 end-5">
          <p className="mb-1 text-[9px] uppercase tracking-[0.25em] text-white/40">
            {planet.type}
          </p>

          <h3 className="font-display text-2xl text-white">{planet.name}</h3>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-5 grid grid-cols-2 gap-3 border-b border-white/[0.06] pb-5">
          <div>
            <p className="text-[9px] uppercase tracking-[0.2em] text-foreground-muted">
              {isRtl ? "القطر" : "Diameter"}
            </p>

            <p className="mt-1 text-sm text-white/80">{planet.diameter}</p>
          </div>

          <div>
            <p className="text-[9px] uppercase tracking-[0.2em] text-foreground-muted">
              {isRtl ? "السنة المدارية" : "Year"}
            </p>

            <p className="mt-1 text-sm text-white/80">{planet.year}</p>
          </div>
        </div>

        <p className="text-sm leading-7 text-foreground-muted">
          {planet.description}
        </p>
      </div>
    </article>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
      <p className="text-[9px] uppercase tracking-[0.2em] text-foreground-muted">
        {label}
      </p>

      <p className="mt-2 text-sm text-white/85">{value}</p>
    </div>
  );
}
