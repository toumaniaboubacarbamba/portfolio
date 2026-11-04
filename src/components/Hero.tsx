const NAME = "Toumani Bamba";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden">
      <div className="mx-auto w-full max-w-5xl px-6 pb-56 pt-24">
        <p className="animate-rise inline-flex items-center gap-2 text-sm text-muted">
          <span className="h-2 w-2 rounded-full bg-warm" aria-hidden />
          Abidjan, Côte d&apos;Ivoire
        </p>

        <h1
          className="animate-rise mt-6 font-serif text-5xl font-medium leading-[1.05] tracking-tight sm:text-7xl"
          style={{ animationDelay: "80ms" }}
        >
          {NAME}
        </h1>

        <p
          className="animate-rise mt-4 font-serif text-2xl text-primary sm:text-3xl"
          style={{ animationDelay: "160ms" }}
        >
          Développeur full-stack · backend &amp; mobile
        </p>

        <p
          className="animate-rise mt-6 max-w-xl text-lg text-muted"
          style={{ animationDelay: "240ms" }}
        >
          Je conçois des API solides et des applications mobiles fiables, du modèle de données jusqu&apos;au déploiement.
        </p>

        <p
          className="animate-rise mt-3 text-sm tracking-wide text-muted"
          style={{ animationDelay: "300ms" }}
        >
          Laravel · NestJS · Next.js · Flutter
        </p>

        <div className="animate-rise mt-10 flex flex-wrap gap-3" style={{ animationDelay: "380ms" }}>
          <a
            href="#projets"
            className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-background transition hover:opacity-90"
          >
            Voir mes projets
          </a>
          <a
            href="/cv.pdf"
            className="rounded-full border border-primary/40 px-6 py-3 text-sm font-medium transition hover:bg-surface"
          >
            Télécharger mon CV
          </a>
        </div>
      </div>

      <Ridges />
    </section>
  );
}

function Ridges() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-56 w-full sm:h-72"
    >
      <path
        className="fill-ridge-far"
        d="M0 150 C140 90 260 100 380 150 S620 210 760 140 S1000 70 1140 130 S1340 190 1440 120 V320 H0 Z"
      />
      <path
        className="fill-ridge-mid"
        d="M0 210 C120 150 260 160 400 210 S640 260 780 200 S1020 140 1160 195 S1360 240 1440 185 V320 H0 Z"
      />
      <path
        className="fill-ridge-near"
        d="M0 270 C160 230 300 235 440 270 S700 305 840 265 S1100 220 1240 260 S1380 290 1440 255 V320 H0 Z"
      />
    </svg>
  );
}