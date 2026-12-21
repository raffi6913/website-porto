const { useState, useEffect, useRef } = React;

/* --------------------------------------------------------------------------
 * Minimal Lucide-style SVG Icons
 * -------------------------------------------------------------------------- */
const Icon = ({ name, className = "w-4 h-4" }) => {
    const props = {
        className,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.75",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
    };

    switch (name) {
        case "linkedin":
            return (
                <svg {...props}>
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                </svg>
            );
        case "mail":
            return (
                <svg {...props}>
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
            );
        case "map-pin":
            return (
                <svg {...props}>
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                </svg>
            );
        case "graduation-cap":
            return (
                <svg {...props}>
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
            );
        case "image":
            return (
                <svg {...props}>
                    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                    <circle cx="9" cy="9" r="2" />
                    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                </svg>
            );
        case "arrow-up-right":
            return (
                <svg {...props}>
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                </svg>
            );
        case "phone":
            return (
                <svg {...props}>
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
            );
        case "x":
            return (
                <svg {...props}>
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                </svg>
            );
        default:
            return null;
    }
};

/* --------------------------------------------------------------------------
 * Reusable Media Frame (Shows real image if set, otherwise clean placeholder)
 * -------------------------------------------------------------------------- */
function MediaFrame({ src, alt, placeholderTitle, placeholderFile, placeholderHint, aspectClass = "aspect-[4/3]", onPreview }) {
    const hasImage = Boolean(src && src.trim() !== "");

    if (hasImage) {
        return (
            <button
                type="button"
                onClick={() => onPreview && onPreview({ src, title: alt })}
                className={`group relative block w-full overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 text-left ${aspectClass}`}
            >
                <img
                    src={src}
                    alt={alt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                />
            </button>
        );
    }

    return (
        <div
            className={`flex w-full flex-col items-center justify-center rounded-lg border border-dashed border-neutral-300 bg-sand/60 p-6 text-center ${aspectClass}`}
        >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-500">
                <Icon name="image" className="w-5 h-5" />
            </div>
            <p className="text-sm font-medium text-neutral-800">{placeholderTitle}</p>
            {placeholderFile && (
                <p className="mt-1 rounded bg-white px-2.5 py-0.5 font-mono text-[11px] text-neutral-600 border border-neutral-200">
                    {placeholderFile}
                </p>
            )}
            {placeholderHint && (
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-neutral-500">
                    {placeholderHint}
                </p>
            )}
        </div>
    );
}

/* --------------------------------------------------------------------------
 * Scroll Reveal Wrapper (IntersectionObserver, triggers once)
 * -------------------------------------------------------------------------- */
function Reveal({ children, delay = 0, className = "" }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        if (!("IntersectionObserver" in window)) {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(el);
                }
            },
            { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={delay ? { transitionDelay: `${delay}ms` } : undefined}
            className={`reveal-item ${visible ? "is-visible" : ""} ${className}`}
        >
            {children}
        </div>
    );
}

/* --------------------------------------------------------------------------
 * Subtle Topographic Contour Backdrop (Geomatics signature, non-intrusive)
 * -------------------------------------------------------------------------- */
function TopographicBackdrop() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full overflow-hidden opacity-[0.055] lg:w-3/4"
        >
            <svg
                viewBox="0 0 800 520"
                fill="none"
                className="h-full w-full object-cover"
                preserveAspectRatio="xMidYMid slice"
            >
                <path
                    d="M60 440C170 360 220 220 380 210C540 200 610 90 770 60"
                    stroke="#111827"
                    strokeWidth="1.1"
                />
                <path
                    d="M110 470C220 385 265 255 415 245C565 235 645 130 790 105"
                    stroke="#111827"
                    strokeWidth="1"
                    className="topo-contour"
                />
                <path
                    d="M170 500C275 415 315 295 455 285C595 275 675 180 810 155"
                    stroke="#ca8a04"
                    strokeWidth="1"
                />
                <path
                    d="M245 520C340 445 375 340 500 330C625 320 700 235 820 215"
                    stroke="#111827"
                    strokeWidth="0.9"
                />
                <path
                    d="M325 535C410 470 445 385 555 375C665 365 730 290 830 275"
                    stroke="#111827"
                    strokeWidth="0.85"
                    className="topo-contour"
                />
                {/* Subtle survey benchmark crosshairs */}
                <g stroke="#ca8a04" strokeWidth="1">
                    <path d="M510 140v12M504 146h12" />
                    <circle cx="510" cy="146" r="8" strokeDasharray="2 2" />
                </g>
            </svg>
        </div>
    );
}

/* --------------------------------------------------------------------------
 * Main Portfolio Application
 * -------------------------------------------------------------------------- */
function App() {
    const data = window.PORTFOLIO_DATA;
    const [previewImg, setPreviewImg] = useState(null);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        if (!data?.siteMeta) return;
        document.title = data.siteMeta.title;
        const setMeta = (sel, val) => {
            const el = document.querySelector(sel);
            if (el && val) el.setAttribute("content", val);
        };
        setMeta('meta[name="application-name"]', data.siteMeta.siteName);
        setMeta('meta[name="apple-mobile-web-app-title"]', data.siteMeta.siteName);
        setMeta('meta[name="description"]', data.siteMeta.description);
        setMeta('meta[property="og:site_name"]', data.siteMeta.siteName);
        setMeta('meta[property="og:title"]', data.siteMeta.title);
        setMeta('meta[property="og:description"]', data.siteMeta.description);
        setMeta('meta[name="twitter:title"]', data.siteMeta.title);
        setMeta('meta[name="twitter:description"]', data.siteMeta.description);
    }, [data]);

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === "Escape") setPreviewImg(null);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);

    useEffect(() => {
        let frame = 0;
        const updateProgress = () => {
            frame = 0;
            const doc = document.documentElement;
            const max = doc.scrollHeight - window.innerHeight;
            const next = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
            setScrollProgress(next);
        };
        const onScroll = () => {
            if (!frame) frame = window.requestAnimationFrame(updateProgress);
        };
        updateProgress();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
        return () => {
            if (frame) window.cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    if (!data) return null;
    const { profile, about, experienceGroups, documentation, education, skillGroups, contact } = data;

    return (
        <div className="min-h-screen bg-[#fafafa] text-neutral-900">
            {/* Minimal Formal Header */}
            <header className="sticky top-0 z-30 border-b border-neutral-200/80 bg-white/90 backdrop-blur-md">
                <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                    <a href="#top" className="group block">
                        <span className="block font-display text-sm font-bold tracking-wide text-neutral-900 transition-colors group-hover:text-amber-700 sm:text-base">
                            {profile.fullName}
                        </span>
                        <span className="block text-[11px] font-medium tracking-[0.12em] text-neutral-500 uppercase">
                            {profile.brandSub}
                        </span>
                    </a>

                    <div className="flex items-center gap-3">
                        <a
                            href={profile.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 transition-colors hover:text-neutral-950"
                        >
                            <span>LinkedIn</span>
                            <Icon name="arrow-up-right" className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                        <a
                            href="#contact"
                            className="inline-flex items-center rounded-md bg-neutral-900 px-3.5 py-2 text-xs font-medium text-white transition-all duration-200 hover:-translate-y-px hover:bg-neutral-800 active:translate-y-0"
                        >
                            Contact Me
                        </a>
                    </div>
                </div>
                <div
                    aria-hidden="true"
                    className="h-[2px] w-full origin-left bg-amber-600/85 transition-transform duration-75"
                    style={{ transform: `scaleX(${scrollProgress})` }}
                />
            </header>

            <main id="top" className="mx-auto max-w-5xl px-6">
                {/* ================================================================ */}
                {/* 1. INTRODUCTION / HERO SECTION                                   */}
                {/* ================================================================ */}
                <section className="relative overflow-hidden border-b border-neutral-200 py-16 sm:py-24">
                    <TopographicBackdrop />
                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                            <div
                                className="hero-enter mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-amber-50 px-3.5 py-1 text-xs font-medium text-neutral-800"
                                style={{ animationDelay: "40ms" }}
                            >
                                <span className="h-1.5 w-1.5 rounded-full bg-amber-500"></span>
                                <span>{profile.educationStatus} · {profile.institution}</span>
                            </div>

                            <h1
                                className="hero-enter font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-5xl sm:leading-[1.12]"
                                style={{ animationDelay: "110ms" }}
                            >
                                {profile.headline}
                            </h1>

                            <p
                                className="hero-enter mt-3 text-sm font-medium tracking-wide text-neutral-500"
                                style={{ animationDelay: "170ms" }}
                            >
                                {profile.interestLine}
                            </p>

                            <p
                                className="hero-enter mt-6 max-w-xl text-base leading-relaxed text-neutral-600"
                                style={{ animationDelay: "230ms" }}
                            >
                                {profile.heroDescription}
                            </p>

                            <div
                                className="hero-enter mt-8 flex flex-wrap items-center gap-3"
                                style={{ animationDelay: "290ms" }}
                            >
                                <a
                                    href={profile.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-neutral-800 hover:shadow-sm active:translate-y-0"
                                >
                                    <Icon name="linkedin" className="w-4 h-4" />
                                    <span>LinkedIn</span>
                                </a>
                                <a
                                    href="#contact"
                                    className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-5 py-2.5 text-sm font-medium text-neutral-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-900 hover:text-neutral-950 active:translate-y-0"
                                >
                                    <Icon name="mail" className="w-4 h-4" />
                                    <span>Contact Me</span>
                                </a>
                            </div>

                            <div
                                className="hero-enter mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-neutral-500"
                                style={{ animationDelay: "340ms" }}
                            >
                                <span className="inline-flex items-center gap-1.5">
                                    <Icon name="map-pin" className="w-3.5 h-3.5 text-amber-600" />
                                    <span>{profile.location}</span>
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                    <Icon name="graduation-cap" className="w-3.5 h-3.5 text-amber-600" />
                                    <span>{profile.institution}</span>
                                </span>
                            </div>
                        </div>

                        <div className="hero-enter lg:col-span-5" style={{ animationDelay: "180ms" }}>
                            <div className="rounded-xl border border-neutral-200 bg-white p-3 shadow-sm transition-shadow duration-300 hover:shadow-md">
                                <MediaFrame
                                    src={profile.heroImage}
                                    alt={profile.fullName}
                                    placeholderTitle={profile.heroImagePlaceholder.label}
                                    placeholderFile={profile.heroImagePlaceholder.suggestedFile}
                                    placeholderHint={profile.heroImagePlaceholder.hint}
                                    aspectClass="aspect-[4/4.5]"
                                    onPreview={setPreviewImg}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* ================================================================ */}
                {/* 2. ABOUT ME                                                      */}
                {/* ================================================================ */}
                <section id="about" className="border-b border-neutral-200 py-16 sm:py-20">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                        <Reveal className="lg:col-span-4">
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
                                01 · Profil
                            </p>
                            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                                {about.title}
                            </h2>
                            <p className="mt-2 text-sm text-neutral-500">{about.subtitle}</p>
                        </Reveal>

                        <Reveal delay={70} className="lg:col-span-8">
                            <div className="space-y-4 text-base leading-relaxed text-neutral-600">
                                {about.paragraphs.map((p, idx) => (
                                    <p key={idx}>{p}</p>
                                ))}
                            </div>

                            <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-neutral-200 pt-6 sm:grid-cols-2">
                                {about.highlights.map((item, idx) => (
                                    <Reveal
                                        key={item.label}
                                        delay={Math.min(idx * 55, 220)}
                                    >
                                        <div className="h-full rounded-lg border border-neutral-200 bg-white p-4 transition-colors duration-200 hover:border-neutral-300">
                                            <dt className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                                                {item.label}
                                            </dt>
                                            <dd className="mt-1 text-sm font-medium text-neutral-900">{item.value}</dd>
                                        </div>
                                    </Reveal>
                                ))}
                            </dl>
                        </Reveal>
                    </div>
                </section>

                {/* ================================================================ */}
                {/* 3. WORK EXPERIENCE & PROJECT EXPERIENCE                          */}
                {/* ================================================================ */}
                <section id="experience" className="border-b border-neutral-200 py-16 sm:py-20">
                    <Reveal className="mb-12">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
                            02 · Pengalaman Kerja, Proyek &amp; Freelance
                        </p>
                        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                            Work &amp; Project Experience
                        </h2>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-500">
                            Dikelompokkan secara jelas antara pengalaman magang (kerja praktik), proyek survei lapangan, dan pekerjaan freelance.
                        </p>
                    </Reveal>

                    <div className="space-y-14">
                        {experienceGroups.map((group) => (
                            <div key={group.groupTitle}>
                                <Reveal className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-200 pb-3">
                                    <h3 className="font-display text-lg font-semibold text-neutral-900">
                                        {group.groupTitle}
                                    </h3>
                                    <span className="text-xs text-neutral-500">{group.groupSubtitle}</span>
                                </Reveal>

                                <div className="space-y-8">
                                    {group.items.map((exp, expIdx) => (
                                        <Reveal key={exp.id} delay={Math.min(expIdx * 60, 180)}>
                                            <article
                                                className="group rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-neutral-300 hover:shadow-md sm:p-8"
                                            >
                                                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                                                    <div className="lg:col-span-7">
                                                        <div className="flex flex-wrap items-center gap-2.5 text-xs">
                                                            <span className="rounded bg-neutral-900 px-2 py-0.5 font-mono font-semibold text-white transition-colors duration-200 group-hover:bg-amber-600">
                                                                {exp.number}
                                                            </span>
                                                        <span className="rounded border border-amber-300 bg-amber-50 px-2.5 py-0.5 font-medium text-neutral-800">
                                                            {exp.category}
                                                        </span>
                                                        <span className="text-neutral-500">{exp.year}</span>
                                                    </div>

                                                    <h4 className="mt-3 font-display text-xl font-bold text-neutral-950">
                                                        {exp.title}
                                                    </h4>

                                                    <div className="mt-1.5 flex flex-col gap-1 text-sm text-neutral-500">
                                                        <span>{exp.organization}</span>
                                                        <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500">
                                                            <Icon name="map-pin" className="w-3.5 h-3.5 shrink-0 text-amber-600" />
                                                            <span>{exp.location}</span>
                                                        </span>
                                                    </div>

                                                    <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                                                        {exp.description}
                                                    </p>

                                                    <div className="mt-5">
                                                        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                                                            Kegiatan &amp; Tanggung Jawab
                                                        </p>
                                                        <ul className="mt-2.5 space-y-2 text-sm text-neutral-700">
                                                            {exp.responsibilities.map((item, i) => (
                                                                <li key={i} className="flex items-start gap-2.5">
                                                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"></span>
                                                                    <span>{item}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>

                                                <div className="lg:col-span-5">
                                                    <MediaFrame
                                                        src={exp.image}
                                                        alt={exp.title}
                                                        placeholderTitle={exp.imagePlaceholder.caption}
                                                        placeholderFile={exp.imagePlaceholder.suggestedFile}
                                                        placeholderHint="Tempat foto dokumentasi kegiatan asli Anda."
                                                        aspectClass="aspect-[4/3]"
                                                        onPreview={setPreviewImg}
                                                    />
                                                </div>
                                            </div>
                                        </article>
                                        </Reveal>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ================================================================ */}
                {/* 4. PROJECT DOCUMENTATION                                         */}
                {/* ================================================================ */}
                <section id="documentation" className="border-b border-neutral-200 py-16 sm:py-20">
                    <Reveal className="mb-10">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
                            03 · Dokumentasi Pekerjaan
                        </p>
                        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                            Project Documentation
                        </h2>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-500">
                            Galeri dokumentasi lapangan, penggunaan alat ukur, peta hasil pekerjaan, gambar teknik, dan pengolahan data spasial. Slot di bawah siap diisi dengan foto asli Anda.
                        </p>
                    </Reveal>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {documentation.map((doc, idx) => (
                            <Reveal key={doc.id} delay={Math.min((idx % 3) * 65, 195)}>
                                <figure
                                    className="flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white p-3 shadow-sm transition-all duration-300 hover:border-neutral-300 hover:shadow-md"
                                >
                                    <MediaFrame
                                        src={doc.image}
                                        alt={doc.title}
                                        placeholderTitle={doc.title}
                                        placeholderFile={doc.suggestedFile}
                                        aspectClass="aspect-[4/3]"
                                        onPreview={setPreviewImg}
                                    />
                                    <figcaption className="px-1 pt-3 pb-1">
                                        <h3 className="text-sm font-semibold text-neutral-900">{doc.title}</h3>
                                        <p className="mt-1 text-xs leading-relaxed text-neutral-500">{doc.caption}</p>
                                    </figcaption>
                                </figure>
                            </Reveal>
                        ))}
                    </div>
                </section>

                {/* ================================================================ */}
                {/* 5. SKILLS & EDUCATION                                            */}
                {/* ================================================================ */}
                <section id="skills" className="py-16 sm:py-20">
                    <Reveal className="mb-10">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
                            04 · Pendidikan &amp; Keahlian Teknis
                        </p>
                        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                            Skills &amp; Education
                        </h2>
                    </Reveal>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                        <Reveal className="lg:col-span-5">
                            <div className="h-full rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-colors duration-200 hover:border-neutral-300">
                                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                                    Pendidikan
                                </span>
                                <h3 className="mt-3 font-display text-xl font-bold text-neutral-950">
                                    {education.program}
                                </h3>
                                <p className="mt-1 text-sm font-medium text-neutral-700">
                                    {education.institution}
                                </p>
                                <div className="mt-4 flex flex-wrap gap-2 text-xs text-neutral-500">
                                    <span className="rounded border border-amber-300 bg-amber-50 px-2.5 py-0.5 font-medium text-neutral-800">
                                        {education.status}
                                    </span>
                                    <span className="rounded border border-neutral-200 bg-neutral-50 px-2.5 py-0.5">
                                        {education.location}
                                    </span>
                                </div>
                            </div>
                        </Reveal>

                        <Reveal delay={75} className="lg:col-span-7">
                            <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-colors duration-200 hover:border-neutral-300">
                                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                                    Technical Skills
                                </span>
                                <div className="mt-4 space-y-5">
                                    {skillGroups.map((grp) => (
                                        <div key={grp.group}>
                                            <h4 className="text-xs font-medium text-neutral-500">{grp.group}</h4>
                                            <div className="mt-2 flex flex-wrap gap-2">
                                                {grp.items.map((skill) => (
                                                    <span
                                                        key={skill}
                                                        className="rounded-md border border-neutral-200 bg-[#fafafa] px-3 py-1.5 text-sm font-medium text-neutral-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-400 hover:bg-white"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </section>

            </main>

            {/* ================================================================ */}
            {/* 6. CONTACT FOOTER                                                */}
            {/* ================================================================ */}
            <footer id="contact" className="border-t border-neutral-800 bg-neutral-900 text-neutral-100">
                <div className="mx-auto max-w-5xl px-6 py-12 sm:py-14">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-400">
                        Contact Information
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
                        <li>
                            <a
                                href={profile.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2.5 font-medium text-white transition-colors hover:text-amber-400"
                            >
                                <Icon name="linkedin" className="w-4 h-4 shrink-0 text-amber-400" />
                                <span>LinkedIn — {profile.displayName}</span>
                                <Icon name="arrow-up-right" className="w-3.5 h-3.5 text-neutral-400" />
                            </a>
                        </li>

                        <li>
                            {profile.email ? (
                                <a
                                    href={`mailto:${profile.email}`}
                                    className="inline-flex items-center gap-2.5 font-medium text-white transition-colors hover:text-amber-400"
                                >
                                    <Icon name="mail" className="w-4 h-4 shrink-0 text-amber-400" />
                                    <span>{profile.email}</span>
                                </a>
                            ) : (
                                <span className="inline-flex items-center gap-2.5 text-neutral-400">
                                    <Icon name="mail" className="w-4 h-4 shrink-0 text-neutral-500" />
                                    <span>
                                        Email: isi <code className="font-mono text-xs text-neutral-200">profile.email</code> di <code className="font-mono text-xs text-neutral-200">portfolioData.js</code>
                                    </span>
                                </span>
                            )}
                        </li>

                        <li>
                            {profile.whatsapp ? (
                                <a
                                    href={`https://wa.me/${profile.whatsapp}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2.5 font-medium text-white transition-colors hover:text-amber-400"
                                >
                                    <Icon name="phone" className="w-4 h-4 shrink-0 text-amber-400" />
                                    <span>+{profile.whatsapp}</span>
                                </a>
                            ) : (
                                <span className="inline-flex items-center gap-2.5 text-neutral-400">
                                    <Icon name="phone" className="w-4 h-4 shrink-0 text-neutral-500" />
                                    <span>
                                        WhatsApp: isi <code className="font-mono text-xs text-neutral-200">profile.whatsapp</code> di <code className="font-mono text-xs text-neutral-200">portfolioData.js</code>
                                    </span>
                                </span>
                            )}
                        </li>
                    </ul>

                    <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-neutral-800 pt-6 text-xs text-neutral-400 sm:flex-row sm:items-center">
                        <p>{profile.institution} · {profile.location}</p>
                        <p>Geomatics Engineering Portfolio</p>
                    </div>
                </div>
            </footer>

            {/* Image Preview Modal (active when user uploads real photos) */}
            {previewImg && (
                <div
                    className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
                    onClick={() => setPreviewImg(null)}
                    role="dialog"
                    aria-modal="true"
                >
                    <div
                        className="modal-panel relative max-h-[90vh] max-w-4xl overflow-hidden rounded-xl bg-white p-2"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between px-3 py-2">
                            <span className="text-xs font-medium text-neutral-700">{previewImg.title}</span>
                            <button
                                type="button"
                                onClick={() => setPreviewImg(null)}
                                className="rounded p-1 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
                                aria-label="Tutup"
                            >
                                <Icon name="x" className="w-4 h-4" />
                            </button>
                        </div>
                        <img
                            src={previewImg.src}
                            alt={previewImg.title}
                            className="max-h-[78vh] w-auto rounded-lg object-contain"
                        />
                    </div>
                </div>
            )}
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
