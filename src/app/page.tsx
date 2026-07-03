import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BarChart3,
  Bell,
  Brain,
  Check,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Droplets,
  Headphones,
  Leaf,
  Lock,
  MapPinned,
  Menu,
  Play,
  Radar,
  Satellite,
  ShieldCheck,
  UserCheck,
  Wifi,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Nyumbani", href: "#nyumbani" },
  { label: "Kuhusu", href: "#kuhusu" },
  { label: "Vipengele", href: "#vipengele" },
  { label: "Jinsi Inavyofanya Kazi", href: "#jinsi" },
  { label: "Bei", href: "#bei" },
  { label: "Msaada", href: "#msaada" },
];

const heroHighlights = [
  { icon: Satellite, title: "Picha za Satelaiti", subtitle: "karibu na Wakati Halisi" },
  { icon: Leaf, title: "Ramani za NDVI na", subtitle: "Afya ya Mazao" },
  { icon: Wifi, title: "Data za Vihisi", subtitle: "vya IoT" },
  { icon: Brain, title: "Mapendekezo ya AI", subtitle: "Yanayoeleweka" },
];

const featureCards = [
  {
    icon: MapPinned,
    title: "Ramani za Mashamba",
    text: "Panga na hifadhi mipaka ya mashamba yako kwa usahihi kwa kutumia ramani za dijitali.",
  },
  {
    icon: Satellite,
    title: "Taarifa za Satelaiti",
    text: "Pata picha za satelaiti karibu na wakati halisi na ramani za NDVI ili kufuatilia afya ya mazao.",
  },
  {
    icon: Radar,
    title: "Vihisi vya IoT",
    text: "Unganisha vihisi vya ardhini ili kupata data za unyevu, halijoto na mazingira kwa maamuzi sahihi.",
  },
  {
    icon: Brain,
    title: "Mapendekezo ya AI",
    text: "Pokea ushauri wa kibinafsi kuhusu umwagiliaji, mbolea na usimamizi wa mazao unaoeleweka.",
  },
  {
    icon: BarChart3,
    title: "Ripoti na Uchambuzi",
    text: "Angalia mwenendo, fanya uchambuzi na pakua ripoti za utendaji wa mashamba yako.",
  },
];

const trustItems = [
  { icon: Lock, text: "Salama na Imehakikiwa" },
  { icon: ShieldCheck, text: "Data yako, inakuhusu wewe" },
  { icon: Cloud, text: "Inapatikana popote, wakati wowote" },
  { icon: Headphones, text: "Msaada kwa wakulima wa Rwanda na Afrika Mashariki" },
];

const processSteps = [
  {
    icon: UserCheck,
    title: "Sajili Akaunti",
    text: "Unda akaunti yako bila malipo na uanze kusimamia shamba lako.",
  },
  {
    icon: MapPinned,
    title: "Chora au Ongeza Mpaka wa Shamba",
    text: "Chora mipaka ya shamba lako kwenye ramani au pakia faili ya GPS/KML.",
  },
  {
    icon: Satellite,
    title: "Tazama Satelaiti, NDVI na Vihisi",
    text: "Fuatilia afya ya mazao, data za vihisi na hali ya hewa karibu na wakati halisi.",
  },
  {
    icon: Brain,
    title: "Pokea Mapendekezo ya AI",
    text: "Pokea mapendekezo ya AI na hatua zinazoeleweka kutekelezeka kwenye shamba lako.",
  },
];

const benefits = [
  {
    icon: Bell,
    title: "Punguza upotevu baada ya mavuno",
    metric: "20%",
    text: "Lenga kupunguza hasara kwa taarifa za soko, afya ya mazao, na hatua za mapema.",
  },
  {
    icon: Droplets,
    title: "Punguza matumizi ya maji",
    metric: "75%",
    text: "Umwagiliaji maji kwa busara kulingana na data halisi ya unyevu.",
  },
  {
    icon: Leaf,
    title: "Ongeza mavuno yaliyothibitishwa",
    metric: "15%",
    text: "Tumia NDVI, vihisi, na ushauri wa agronomia kulinda ongezeko la mavuno.",
  },
  {
    icon: BarChart3,
    title: "Fikia matumizi hai",
    metric: "10k",
    text: "Jukwaa limeundwa kusaidia agizo la 2026 la kufikia watumiaji hai 10,000.",
  },
];

const personas = [
  {
    title: "Wakulima Wadogo",
    text: "Rahisi kutumia na nafuu ili kuboresha maamuzi ya kila siku shambani.",
    image: "/images/persona-smallholder-farmer.png",
    imageAlt: "Mkulima mdogo akitumia kompyuta kibao shambani.",
    imagePosition: "center",
  },
  {
    title: "Wataalamu wa Kilimo",
    text: "Zana za kitaalamu kwa ushauri na usimamizi wa mashamba.",
    image: "/images/persona-agronomist.png",
    imageAlt: "Mtaalamu wa kilimo akitumia kompyuta kibao kwenye shamba.",
    imagePosition: "42% center",
  },
  {
    title: "Wasimamizi wa Mashamba",
    text: "Dhibiti mashamba mengi na ufuatilie utendaji kwa urahisi.",
    image: "/images/persona-farm-manager.png",
    imageAlt: "Trekta kwenye shamba kubwa la mazao.",
    imagePosition: "center",
  },
  {
    title: "Vyama na Mashirika ya Kilimo",
    text: "Tafuta maana ya pamoja na kusaidia wanachama kwa data na uchambuzi.",
    image: "/images/persona-cooperative.png",
    imageAlt: "Kikundi cha wakulima kikiwa shambani.",
    imagePosition: "center",
  },
];

const pricingPlans = [
  {
    name: "Bure",
    subtitle: "Kwa wakulima wadogo wanaoanza",
    price: "RWF 0",
    period: "/mwezi",
    features: ["Hadi mashamba 2", "Ramani za NDVI (historia)", "Taarifa ya hali ya hewa", "Mapendekezo ya AI (mizinga)"],
    button: "Anza Bure",
  },
  {
    name: "Premium",
    subtitle: "Kwa wakulima wanaohitaji zaidi",
    price: "RWF 15,000",
    period: "/mwezi",
    features: [
      "Mashamba yoyote ya kilimo",
      "NDVI ya karibu na wakati halisi",
      "Vihisi vya IoT na arifa",
      "Mapendekezo kamili ya AI",
      "Ripoti na uchambuzi wa kina",
    ],
    button: "Chagua Premium",
    highlighted: true,
  },
  {
    name: "Kwa Mashirika",
    subtitle: "Kwa vyama, vyama na mashirika",
    price: "Omba Bei",
    features: ["Usimamizi wa watumiaji", "Dashibodi na ripoti maalum", "Mafunzo na usaidizi maalum", "Ujumuishaji wa API"],
    button: "Omba Demo",
  },
];

const faqItems = [
  "ShambaSmart ni nini?",
  "Je, ninaweza kutumia bila kihisi?",
  "NDVI inanisadiaje?",
  "Je, data yangu ni salama?",
  "Ninawezaje kuanza?",
];

export default function HomePage() {
  return (
    <main className="landing-page min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <FeatureSection />
      <TrustStrip />
      <ProcessSection />
      <CapabilitiesSection />
      <BenefitsSection />
      <PersonaSection />
      <PricingSection />
      <FaqSecuritySection />
      <FinalCta />
      <Footer />
    </main>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-card/95 shadow-[var(--landing-shadow-subtle)] backdrop-blur">
      <div className="flex h-16 w-full items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-medium lg:flex" aria-label="Urambazaji mkuu">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={
                item.label === "Nyumbani"
                  ? "relative text-primary no-underline after:absolute after:-bottom-5 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-primary"
                  : "landing-nav-link no-underline"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <button className="inline-flex h-10 items-center gap-2 rounded-md border bg-background px-3 text-sm font-medium" type="button">
            <span aria-hidden="true" className="text-xs font-semibold uppercase">RW</span> Rwanda <ChevronDown className="h-4 w-4" />
          </button>
          <Button variant="outline" size="sm" asChild>
            <Link href="/login" className="no-underline">Ingia</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/register" className="no-underline">Jisajili Bure</Link>
          </Button>
        </div>
        <details className="relative lg:hidden">
          <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-md border bg-background" aria-label="Fungua menyu">
            <Menu className="h-5 w-5" />
          </summary>
          <div className="absolute right-0 mt-3 w-72 rounded-lg border bg-card p-4 shadow-[var(--landing-shadow)]">
            <nav className="grid gap-3" aria-label="Menyu ya simu">
              {navItems.map((item) => (
                <Link key={item.label} href={item.href} className="rounded-md px-3 py-2 text-sm font-medium no-underline hover:bg-secondary">
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 grid gap-2">
              <Button variant="outline" size="sm">RW Rwanda</Button>
              <Button variant="outline" size="sm" asChild>
                <Link href="/login" className="no-underline">Ingia</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/register" className="no-underline">Jisajili Bure</Link>
              </Button>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}

function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center no-underline ${footer ? "rounded-lg bg-white p-2 shadow-[var(--landing-shadow-subtle)]" : ""}`}
      aria-label="Faminga ShambaSmart nyumbani"
    >
      <Image
        src="/images/faminga-shambasmart-logo.png"
        alt="Faminga ShambaSmart"
        width={260}
        height={108}
        priority={!footer}
        className={footer ? "h-14 w-auto object-contain" : "h-12 w-auto object-contain"}
      />
    </Link>
  );
}

function Hero() {
  return (
    <section id="nyumbani" className="landing-hero relative min-h-[calc(100vh-4rem)] min-h-[calc(100svh-4rem)] scroll-mt-16 overflow-hidden border-b">
      <div className="absolute inset-y-0 right-0 w-full lg:w-[68%]" aria-hidden="true">
        <Image
          src="/images/shambasmart-hero.png"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 68vw, 100vw"
          className="h-full w-full object-cover object-[58%_center] lg:object-contain lg:object-right"
        />
      </div>
      <div className="landing-hero-scrim absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 grid min-h-[calc(100vh-4rem)] min-h-[calc(100svh-4rem)] w-full items-center gap-10 px-5 py-8 sm:px-8 md:px-12 lg:grid-cols-[minmax(0,0.52fr)_minmax(0,0.48fr)] lg:px-16 xl:px-24">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl lg:text-6xl">
            <span className="sm:whitespace-nowrap">Faminga <span className="text-primary">ShambaSmart</span></span>
            <span className="mt-1 block text-2xl font-extrabold sm:text-3xl lg:text-4xl">Farm Maps. Better Decisions.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            Jukwaa la maamuzi linalosaidia wakulima na wataalamu wa kilimo kupanga mipaka ya mashamba, kufuatilia
            afya ya mazao, kupokea taarifa za satelaiti, vipimo vya sensa, na mapendekezo ya AI yanayoeleweka na
            kutekelezeka.
          </p>
          <div className="mt-8 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
            {heroHighlights.map((item, index) => (
              <HeroHighlight key={item.title} {...item} separated={index > 0} />
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="h-12 px-6">
              <Link href="/register" className="no-underline">
                Anza Sasa - Bure <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-12 px-6">
              <Link href="#jinsi" className="no-underline">
                <Play className="h-4 w-4" /> Tazama Jinsi Inavyofanya Kazi
              </Link>
            </Button>
          </div>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Imetengenezwa Kigali, kwa wakulima wa Rwanda na Afrika Mashariki.
          </p>
        </div>
        <div className="hidden min-h-[420px] lg:block" aria-hidden="true" />
      </div>
    </section>
  );
}

function HeroHighlight({ icon: Icon, title, subtitle, separated }: { icon: LucideIcon; title: string; subtitle: string; separated?: boolean }) {
  return (
    <div className={`flex items-center gap-3 sm:block sm:text-center ${separated ? "sm:border-l sm:pl-4" : ""}`}>
      <Icon className="h-7 w-7 shrink-0 text-primary sm:mx-auto" />
      <p className="mt-0 text-sm font-semibold sm:mt-3">{title}</p>
      <p className="text-xs text-muted-foreground">{subtitle}</p>
    </div>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      {eyebrow ? <Badge variant="accent">{eyebrow}</Badge> : null}
      <h2 className="mt-3 text-2xl font-extrabold tracking-normal sm:text-3xl">{title}</h2>
      <span className="mx-auto mt-3 block h-1 w-16 rounded-full bg-primary" />
    </div>
  );
}

function FeatureSection() {
  return (
    <section id="vipengele" className="scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle title="Kwa nini ShambaSmart?" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {featureCards.map((feature) => <FeatureCard key={feature.title} {...feature} />)}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <article className="min-h-44 rounded-lg border bg-card p-6 shadow-[var(--landing-shadow-subtle)]">
      <Icon className="h-9 w-9 text-primary" />
      <h3 className="mt-4 font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
    </article>
  );
}

function TrustStrip() {
  return (
    <section id="kuhusu" className="scroll-mt-20 bg-primary px-4 py-5 text-primary-foreground sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {trustItems.map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center justify-center gap-3 text-sm font-semibold">
            <Icon className="h-5 w-5" />
            <span>{text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section id="jinsi" className="scroll-mt-20 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle title="Jinsi Inavyofanya Kazi" />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <div key={step.title} className="relative">
              {index < processSteps.length - 1 ? (
                <ArrowRight className="absolute -right-5 top-24 hidden h-5 w-5 text-primary lg:block" />
              ) : null}
              <ProcessStep index={index + 1} {...step} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessStep({ icon: Icon, title, text, index }: { icon: LucideIcon; title: string; text: string; index: number }) {
  return (
    <article className="relative rounded-lg border bg-card p-6 text-center shadow-[var(--landing-shadow-subtle)]">
      <span className="absolute -top-4 left-1/2 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full bg-primary font-mono text-sm font-bold text-primary-foreground">
        {index}
      </span>
      <Icon className="mx-auto mt-5 h-10 w-10 text-primary" />
      <h3 className="mt-4 font-bold">{index}. {title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p>
    </article>
  );
}

function CapabilitiesSection() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-5">
        <CapabilityBlock
          title="Ramani za Shamba na Mipaka"
          text="Tengeneza, hifadhi na dhibiti mipaka ya mashamba yako kwa usahihi. Kagua maeneo, ukubwa na maeneo ya jirani kwa urahisi."
          bullets={["Chora kwenye ramani au pakia faili", "Pima ukubwa kiotomatiki", "Hifadhi maeneo mengi ya mashamba"]}
          visual={<MapPreview />}
        />
        <CapabilityBlock
          id="ndvi"
          title="NDVI na Afya ya Mazao"
          text="Tumia ramani za NDVI kuchunguza afya ya mazao kupitia mimea na kugundua maeneo yenye matatizo mapema."
          bullets={["Ramani za NDVI za karibu na wakati halisi", "Rekodi ya kihistoria ya afya ya mazao", "Gundua maeneo yenye mkazo mapema"]}
          visual={<NdviPreview />}
          reverse
        />
        <CapabilityBlock
          title="Data za Vihisi vya IoT"
          text="Unganisha vihisi vya ardhini na hali ya hewa ili kupata data sahihi kwa maamuzi bora ya shambani."
          bullets={["Unyevu wa udongo", "Halijoto na mvua", "Afya ya kifaa"]}
          visual={<SensorPreview />}
        />
        <CapabilityBlock
          title="Mapendekezo ya AI Yanayoeleweka"
          text="Pokea ushauri wa kibinafsi, rahisi kuelewa na hatua zinazoweza kutekelezeka."
          bullets={["Ushauri kuhusu umwagiliaji na mbolea", "Tahadhari za wadudu na magonjwa", "Mapendekezo ya eneo mahsusi"]}
          visual={<AiPreview />}
          reverse
        />
      </div>
    </section>
  );
}

function CapabilityBlock({
  id,
  title,
  text,
  bullets,
  visual,
  reverse,
}: {
  id?: string;
  title: string;
  text: string;
  bullets: string[];
  visual: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <article id={id} className="grid items-center gap-8 rounded-xl border bg-card p-6 shadow-[var(--landing-shadow-subtle)] lg:grid-cols-2">
      <div className={reverse ? "lg:order-2" : ""}>
        <h2 className="text-2xl font-extrabold tracking-normal">{title}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">{text}</p>
        <CheckList items={bullets} />
      </div>
      <div className={reverse ? "lg:order-1" : ""}>{visual}</div>
    </article>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 grid gap-2 text-sm">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function MapPreview() {
  return (
    <ImagePreview
      src="/images/shambasmart-farms-map.png"
      alt="Muonekano wa ramani ya mashamba yenye mipaka na orodha ya mashamba."
      position="center"
    />
  );
}

function NdviPreview() {
  return (
    <ImagePreview
      src="/images/shambasmart-hero-ndvi.png"
      alt="Muonekano wa ramani ya NDVI na kipimo cha afya ya mazao."
      position="center"
    />
  );
}

function ImagePreview({ src, alt, position = "center" }: { src: string; alt: string; position?: string }) {
  return (
    <div className="relative min-h-72 overflow-hidden rounded-lg border bg-card shadow-[var(--landing-shadow-subtle)]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 600px, 100vw"
        className="object-cover"
        style={{ objectPosition: position }}
      />
    </div>
  );
}

function SensorPreview() {
  return (
    <ImagePreview
      src="/images/shambasmart-iot-sensors.png"
      alt="Muonekano wa dashibodi ya vihisi vya IoT kwa unyevu wa udongo, halijoto na mvua."
      position="center"
    />
  );
}

function AiPreview() {
  return (
    <div className="rounded-lg border bg-background p-5 shadow-[var(--landing-shadow-subtle)]">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold">Mapendekezo ya AI</h3>
          <p className="text-sm text-muted-foreground">06 Mei 2024</p>
        </div>
        <Brain className="h-5 w-5 text-primary" />
      </div>
      <p className="mt-5 leading-7">Sehemu ya mashamba yako inaonyesha mkazo wa maji.</p>
      <p className="mt-3 font-bold">Pendekezo: Ongeza umwagiliaji katika eneo lenye rangi nyekundu.</p>
      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm text-primary"><Leaf className="h-4 w-4" /> Uhakika wa AI <b>88%</b></p>
        <Button>Soma Zaidi</Button>
      </div>
    </div>
  );
}

function BenefitsSection() {
  return (
    <section id="bei" className="scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle title="Faida kwa Wakulima wa Rwanda" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <article key={benefit.title} className="rounded-lg border bg-card p-6 shadow-[var(--landing-shadow-subtle)]">
              <benefit.icon className="h-8 w-8 text-primary" />
              <p className="mt-4 text-sm font-bold">{benefit.title}</p>
              <p className="mt-2 font-mono text-4xl font-extrabold text-primary">{benefit.metric}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{benefit.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PersonaSection() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle title="Inafaa kwa Nani?" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {personas.map((persona) => (
            <article key={persona.title} className="overflow-hidden rounded-lg border bg-card shadow-[var(--landing-shadow-subtle)]">
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={persona.image}
                  alt={persona.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: persona.imagePosition }}
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold">{persona.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{persona.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionTitle title="Bei Rahisi na Inayoeleweka" />
        <div className="grid items-stretch gap-5 lg:grid-cols-3">
          {pricingPlans.map((plan) => <PricingCard key={plan.name} {...plan} />)}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          <Lock className="mr-2 inline h-4 w-4" />
          Malipo salama. Unaweza kubadili au kughairi wakati wowote.
        </p>
      </div>
    </section>
  );
}

function PricingCard({
  name,
  subtitle,
  price,
  period,
  features,
  button,
  highlighted,
}: {
  name: string;
  subtitle: string;
  price: string;
  period?: string;
  features: string[];
  button: string;
  highlighted?: boolean;
}) {
  return (
    <article className={`relative rounded-xl border bg-card p-7 shadow-[var(--landing-shadow-subtle)] ${highlighted ? "border-primary shadow-[var(--landing-shadow)] lg:-mt-4" : ""}`}>
      {highlighted ? (
        <div className="absolute inset-x-0 -top-4 mx-auto w-48 rounded-t-lg bg-primary px-4 py-2 text-center text-xs font-bold text-primary-foreground">
          Inapendekezwa
        </div>
      ) : null}
      <h3 className="text-lg font-bold">{name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      <p className="mt-7 font-mono text-4xl font-extrabold">
        {price} {period ? <span className="text-sm font-normal text-muted-foreground">{period}</span> : null}
      </p>
      <ul className="mt-7 grid gap-3 text-sm">
        {features.map((feature) => (
          <li key={feature} className="flex gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Button className="mt-8 w-full" variant={highlighted ? "default" : "outline"} asChild>
        <Link href={button === "Omba Demo" ? "#msaada" : "/register"} className="no-underline">
          {button}
        </Link>
      </Button>
    </article>
  );
}

function FaqSecuritySection() {
  return (
    <section id="msaada" className="scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-3">
          {faqItems.map((item, index) => (
            <details key={item} className="rounded-lg border bg-card px-5 py-4 shadow-[var(--landing-shadow-subtle)]" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {item}
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </summary>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                ShambaSmart hufanya taarifa za shamba kuwa rahisi kuelewa kupitia ramani, data na mapendekezo ya hatua.
              </p>
            </details>
          ))}
        </div>
        <article className="flex items-center gap-6 rounded-xl border bg-card p-8 shadow-[var(--landing-shadow-subtle)]">
          <div className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-secondary text-primary">
            <ShieldCheck className="h-10 w-10" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold tracking-normal">Faragha na Usalama</h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              Tunahifadhi data yako kulingana na viwango vya kisasa vya usalama. Unadhibiti data yako na ni mali yako.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="cta-field relative mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-2xl border p-8 text-primary-foreground shadow-[var(--landing-shadow)] lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
        <Image
          src="/images/shambasmart-cta-field.png"
          alt=""
          fill
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="cta-field-overlay absolute inset-0" aria-hidden="true" />
        <div className="relative z-10">
          <h2 className="text-3xl font-extrabold tracking-normal">Tayari kuboresha maamuzi ya shamba lako?</h2>
          <p className="mt-4 max-w-2xl text-primary-foreground/85">
            Jiunge na mfumo unaotoka kwa majaribio ya wakulima 7,800+ kuelekea watumiaji hai 10,000.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button variant="secondary" asChild>
              <Link href="/register" className="no-underline">Jisajili Bure</Link>
            </Button>
            <Button variant="outline" className="border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10" asChild>
              <Link href="#msaada" className="no-underline">Omba Demo</Link>
            </Button>
          </div>
        </div>
        <div className="relative z-10 grid content-center gap-4">
          {["Rahisi kutumia", "Tegemea data halisi", "Imetengenezwa Kigali"].map((item) => (
            <p key={item} className="flex items-center gap-3 font-semibold">
              <CheckCircle2 className="h-5 w-5" />
              {item}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-primary px-4 py-10 text-primary-foreground sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
        <div>
          <Logo footer />
          <p className="mt-4 max-w-sm text-sm text-primary-foreground/80">
            Tunakusaidia wakulima wa Rwanda na Afrika Mashariki kufanya maamuzi bora kwa kutumia data ya satelaiti, vihisi na AI.
          </p>
          <div className="mt-5 flex gap-3">
            {[
              ["Facebook", "f"],
              ["X/Twitter", "X"],
              ["Instagram", "ig"],
              ["LinkedIn", "in"],
            ].map(([label, mark]) => (
              <Link key={label} href="#" aria-label={label} className="grid h-9 w-9 place-items-center rounded-full border border-primary-foreground/30 text-xs font-bold text-primary-foreground no-underline">
                {mark}
              </Link>
            ))}
          </div>
        </div>
        <FooterLinks title="Viungo vya Haraka" links={["Nyumbani", "Vipengele", "Jinsi Inavyofanya Kazi", "Bei", "Msaada"]} />
        <FooterLinks title="Bidhaa" links={["Ramani za Mashamba", "NDVI na Afya ya Mazao", "Vihisi vya IoT", "Mapendekezo ya AI", "Ripoti na Uchambuzi"]} />
        <div>
          <h3 className="font-bold">Mawasiliano</h3>
          <ul className="mt-4 grid gap-2 text-sm text-primary-foreground/80">
            <li>Kigali, Rwanda</li>
            <li>Faminga Ltd</li>
            <li>info@faminga.app</li>
            <li>www.faminga.app</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-8 flex max-w-7xl flex-col justify-between gap-3 border-t border-primary-foreground/20 pt-5 text-sm text-primary-foreground/80 sm:flex-row">
        <p>© 2026 Faminga ShambaSmart. Haki zote zimehifadhiwa.</p>
        <p>Imetengenezwa Kigali, kwa wakulima wa Rwanda na Afrika Mashariki.</p>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h3 className="font-bold">{title}</h3>
      <ul className="mt-4 grid gap-2 text-sm text-primary-foreground/80">
        {links.map((link) => (
          <li key={link}>
            <Link href="#" className="text-primary-foreground/80 no-underline hover:text-primary-foreground">{link}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
