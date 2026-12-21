const { useState, useEffect, useRef } = React;

/* --------------------------------------------------------------------------
 * Typewriter Text with Blinking Cursor
 * -------------------------------------------------------------------------- */
function TypewriterText({ text, speed = 42, startDelay = 160 }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!text) return;
        const prefersReduced =
            typeof window !== "undefined" &&
            window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (prefersReduced) {
            setCount(text.length);
            return;
        }

        setCount(0);
        let intervalId = null;
        const timeoutId = window.setTimeout(() => {
            intervalId = window.setInterval(() => {
                setCount((prev) => {
                    if (prev >= text.length) {
                        window.clearInterval(intervalId);
                        return prev;
                    }
                    return prev + 1;
                });
            }, speed);
        }, startDelay);

        return () => {
            window.clearTimeout(timeoutId);
            if (intervalId) window.clearInterval(intervalId);
        };
    }, [text, speed, startDelay]);

    return (
        <>
            <span>{text.slice(0, count)}</span>
            <span aria-hidden="true" className="typewriter-cursor" />
        </>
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
            { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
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
 * Monochrome 3D Topographic Contour Terrain SVG (Obsidian Specimen Plate)
 * -------------------------------------------------------------------------- */
function TerrainContourSvg() {
    const lines = [
        "M20 215 Q120 175 210 190 T400 165 T580 185",
        "M20 195 Q125 148 215 162 T405 132 T580 158",
        "M20 175 Q130 120 220 135 T410 100 T580 130",
        "M20 155 Q135 92 225 108 T415 70 T580 102",
        "M20 135 Q140 68 230 84 T420 44 T580 78",
        "M45 115 Q150 48 235 64 T425 26 T560 58",
        "M90 95 Q165 34 245 48 T420 16 T530 42",
    ];

    return (
        <svg
            viewBox="0 0 600 240"
            fill="none"
            className="w-full h-64 md:h-80 border border-outline bg-surface-obsidian"
            aria-label="Visualisasi model kontur topografi 3D monokrom"
        >
            {/* Subtle survey grid */}
            <g stroke="#5D5F5F" strokeWidth="0.5" opacity="0.35">
                <line x1="120" y1="0" x2="120" y2="240" />
                <line x1="240" y1="0" x2="240" y2="240" />
                <line x1="360" y1="0" x2="360" y2="240" />
                <line x1="480" y1="0" x2="480" y2="240" />
                <line x1="0" y1="60" x2="600" y2="60" />
                <line x1="0" y1="120" x2="600" y2="120" />
                <line x1="0" y1="180" x2="600" y2="180" />
            </g>

            {/* Elevation contour profiles */}
            {lines.map((d, idx) => (
                <path
                    key={idx}
                    d={d}
                    stroke={idx % 2 === 0 ? "#F1F1F1" : "#D4D4D4"}
                    strokeWidth={idx === 3 ? "1.4" : "0.9"}
                    opacity={0.35 + idx * 0.08}
                    className={idx % 3 === 1 ? "contour-line-dash" : undefined}
                />
            ))}

            {/* Benchmark crosshairs */}
            <g stroke="#F1F1F1" strokeWidth="1" opacity="0.85">
                <line x1="225" y1="100" x2="225" y2="116" />
                <line x1="217" y1="108" x2="233" y2="108" />
                <circle cx="225" cy="108" r="6" strokeDasharray="2 2" />
                <text x="237" y="106" fill="#D4D4D4" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                    BM-01 +14.28m
                </text>
            </g>
            <g stroke="#D4D4D4" strokeWidth="1" opacity="0.75">
                <line x1="415" y1="62" x2="415" y2="78" />
                <line x1="407" y1="70" x2="423" y2="70" />
                <circle cx="415" cy="70" r="5" />
                <text x="427" y="68" fill="#D4D4D4" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                    TP-04 +28.60m
                </text>
            </g>
        </svg>
    );
}

/* --------------------------------------------------------------------------
 * Auto-Loading Asset Image (Tries src, then suggestedFile extensions; auto-crops)
 * -------------------------------------------------------------------------- */
function buildAssetCandidates(primarySrc, suggestedFile) {
    if (primarySrc && primarySrc.trim() !== "") return [primarySrc.trim()];
    if (!suggestedFile) return [];
    const base = suggestedFile.replace(/\.[^.]+$/, "");
    const exts = [".jpg", ".jpeg", ".png", ".webp"];
    const list = [suggestedFile];
    exts.forEach((ext) => {
        const candidate = `${base}${ext}`;
        if (!list.includes(candidate)) list.push(candidate);
    });
    return list;
}

function AutoAssetImage({
    primarySrc,
    suggestedFile,
    alt,
    containerClassName = "",
    imgClassName = "h-full w-full object-cover object-center",
    onPreview,
    fallback = null,
}) {
    const candidates = React.useMemo(
        () => buildAssetCandidates(primarySrc, suggestedFile),
        [primarySrc, suggestedFile]
    );
    const [idx, setIdx] = useState(0);

    useEffect(() => {
        setIdx(0);
    }, [primarySrc, suggestedFile]);

    const currentSrc = candidates[idx];

    if (!currentSrc) {
        return fallback;
    }

    return (
        <button
            type="button"
            onClick={() => onPreview && onPreview({ src: currentSrc, title: alt })}
            className={`group relative block w-full overflow-hidden text-left ${containerClassName}`}
        >
            <img
                src={currentSrc}
                alt={alt}
                loading="lazy"
                onError={() => setIdx((prev) => prev + 1)}
                className={`${imgClassName} transition-transform duration-300 group-hover:scale-[1.02]`}
            />
        </button>
    );
}

/* --------------------------------------------------------------------------
 * Blueprint Media Frame (Shows auto-loaded image if present, else clean plate)
 * -------------------------------------------------------------------------- */
function BlueprintMediaFrame({ src, suggestedFile, alt, label, onPreview, className = "h-48" }) {
    const placeholder = (
        <div
            className={`flex w-full flex-col items-center justify-center border-b border-outline-variant bg-surface-container-low p-gutter-lg text-center ${className}`}
        >
            <span className="material-symbols-outlined text-headline-md text-on-surface-variant mb-gutter-sm" aria-hidden="true">
                photo_camera
            </span>
            <p className="font-label text-label-sm text-on-surface uppercase">{label || alt}</p>
            {suggestedFile && (
                <p className="mt-gutter-xs border border-outline-variant bg-surface-container-lowest px-gutter-sm py-gutter-xs font-label text-label-sm text-on-surface-variant">
                    {suggestedFile}
                </p>
            )}
        </div>
    );

    return (
        <AutoAssetImage
            primarySrc={src}
            suggestedFile={suggestedFile}
            alt={alt}
            onPreview={onPreview}
            containerClassName={`border-b border-outline-variant bg-surface-container-low ${className}`}
            imgClassName="h-full w-full object-cover object-center"
            fallback={placeholder}
        />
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

    // Flatten experienceGroups into the 2x2 architectural grid while preserving group category labels
    const allExperiences = experienceGroups.flatMap((group) =>
        group.items.map((item) => ({
            ...item,
            badgeLabel: group.groupTitle,
        }))
    );

    const renderDocVisual = (doc) => {
        if (doc.id === "doc-3" || doc.id === "doc-5") {
            const customPlate =
                doc.id === "doc-3" ? (
                    <div className="h-52 p-gutter-lg border-b border-outline-variant bg-surface-obsidian text-on-surface-obsidian flex flex-col justify-between">
                        <span className="font-label text-label-sm text-surface-container-high uppercase">
                            TABEL REKAPITULASI KOORDINAT
                        </span>
                        <div className="font-label text-label-md text-on-surface-obsidian tabular-nums flex flex-col gap-gutter-xs">
                            <span>BM-01  X: 529412.40  Y: 9402815.12  Z: +14.280m</span>
                            <span>BM-02  X: 529458.15  Y: 9402840.76  Z: +13.945m</span>
                            <span>VOL    CUT: 1,420.5 m³  FILL: 385.2 m³</span>
                        </div>
                    </div>
                ) : (
                    <div className="h-52 p-gutter-lg border-b border-outline-variant bg-surface-container-low flex flex-col justify-between">
                        <span className="font-label text-label-sm text-on-surface-variant uppercase">
                            CAD / CIVIL 3D · CROSS SECTION
                        </span>
                        <div className="border border-outline-variant bg-surface-container-lowest p-gutter-md flex items-center justify-between">
                            <span className="font-label text-label-md text-on-surface uppercase tabular-nums">
                                STA 0+000 — 0+250
                            </span>
                            <span className="material-symbols-outlined text-title-lg text-on-surface" aria-hidden="true">
                                architecture
                            </span>
                        </div>
                    </div>
                );

            return (
                <AutoAssetImage
                    primarySrc={doc.image}
                    suggestedFile={doc.suggestedFile}
                    alt={doc.title}
                    onPreview={setPreviewImg}
                    containerClassName="h-52 border-b border-outline-variant bg-surface-container-low"
                    imgClassName="h-full w-full object-cover object-center"
                    fallback={customPlate}
                />
            );
        }

        return (
            <BlueprintMediaFrame
                src={doc.image}
                alt={doc.title}
                suggestedFile={doc.suggestedFile}
                label={doc.title}
                onPreview={setPreviewImg}
                className="h-52"
            />
        );
    };

    const docTags = [
        "DOC-01 · LAPANGAN",
        "DOC-02 · INSTRUMEN",
        "DOC-03 · KOMPUTASI",
        "DOC-04 · KARTOGRAFI",
        "DOC-05 · DRAFTING",
        "DOC-06 · GIS & REMOTE SENSING",
    ];

    return (
        <div className="min-h-screen bg-surface text-on-surface">
            {/* Rigid Hairline-Partitioned Top Cell Bar */}
            <header className="sticky top-0 z-30 bg-surface-container-lowest border-b border-outline-variant">
                <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 border-x border-outline-variant">
                    {/* Identity Cell */}
                    <a
                        href="#top"
                        className="flex flex-col justify-center px-gutter-md md:px-gutter-lg py-gutter-md border-r border-outline-variant hover:bg-surface-container-low transition-colors duration-state-change ease-state-change"
                    >
                        <span className="font-title text-title-lg text-on-surface tracking-tight">
                            {profile.fullName}
                        </span>
                        <span className="font-label text-label-sm text-on-surface-variant uppercase">
                            {profile.brandSub}
                        </span>
                    </a>

                    {/* Navigation Links Cell (Desktop) */}
                    <nav
                        aria-label="Navigasi Utama"
                        className="hidden lg:flex lg:col-span-2 items-center justify-around px-gutter-md border-r border-outline-variant"
                    >
                        <a
                            href="#profil"
                            className="font-label text-label-md text-on-surface-variant hover:text-on-surface uppercase transition-colors duration-state-change ease-state-change"
                        >
                            01 · Profil
                        </a>
                        <a
                            href="#pengalaman"
                            className="font-label text-label-md text-on-surface-variant hover:text-on-surface uppercase transition-colors duration-state-change ease-state-change"
                        >
                            02 · Pengalaman
                        </a>
                        <a
                            href="#dokumentasi"
                            className="font-label text-label-md text-on-surface-variant hover:text-on-surface uppercase transition-colors duration-state-change ease-state-change"
                        >
                            03 · Dokumentasi
                        </a>
                        <a
                            href="#keahlian"
                            className="font-label text-label-md text-on-surface-variant hover:text-on-surface uppercase transition-colors duration-state-change ease-state-change"
                        >
                            04 · Keahlian
                        </a>
                    </nav>

                    {/* Action Cell */}
                    <div className="flex items-center justify-end gap-gutter-sm px-gutter-md md:px-gutter-lg py-gutter-sm">
                        <a
                            href={profile.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group hidden sm:inline-flex items-center justify-center gap-gutter-xs bg-surface-container-lowest text-on-surface px-gutter-md py-gutter-sm rounded-sm border border-outline-variant hover:border-primary hover:bg-surface-container-low transition-colors duration-state-change ease-state-change"
                        >
                            <span className="font-label text-label-md uppercase">LinkedIn</span>
                            <span
                                className="material-symbols-outlined text-body-md transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                            >
                                north_east
                            </span>
                        </a>
                        <a
                            href="#kontak"
                            className="inline-flex items-center justify-center gap-gutter-xs bg-primary text-on-primary px-gutter-md py-gutter-sm rounded-sm border border-primary hover:bg-on-surface-variant transition-colors duration-state-change ease-state-change"
                        >
                            <span className="font-label text-label-md uppercase">Contact Me</span>
                        </a>
                    </div>
                </div>

                {/* Scroll Progress Hairline */}
                <div
                    aria-hidden="true"
                    className="h-[2px] w-full origin-left bg-primary transition-transform duration-75"
                    style={{ transform: `scaleX(${scrollProgress})` }}
                />
            </header>

            {/* Main Exposed Modular Blueprint Frame */}
            <main id="top" className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-lg md:py-gutter-xl">
                {/* Band 1: Hero Title-Block Matrix */}
                <section
                    aria-label="Perkenalan"
                    className="grid grid-cols-1 lg:grid-cols-4 border border-outline-variant bg-surface-container-lowest"
                >
                    {/* Left 3 Columns: Editorial Identity & Primary Actions */}
                    <div className="lg:col-span-3 p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg border-b lg:border-b-0 lg:border-r border-outline-variant">
                        <div className="flex flex-col gap-gutter-md">
                            {/* Status Telemetry Bar */}
                            <div
                                className="hero-enter flex flex-wrap items-center gap-gutter-sm"
                                style={{ animationDelay: "30ms" }}
                            >
                                <span
                                    role="status"
                                    aria-label="Aktif"
                                    className="inline-block w-2 h-2 rounded-full bg-success"
                                />
                                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                                    {profile.educationStatus} · {profile.institution}
                                </span>
                            </div>

                            {/* Monumental Headline */}
                            <h1
                                aria-label={profile.headline}
                                className="hero-enter font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase text-balance min-h-[1.2em]"
                                style={{ animationDelay: "90ms" }}
                            >
                                <TypewriterText text={profile.headline} speed={42} startDelay={180} />
                            </h1>

                            {/* Discipline Strip */}
                            <div
                                className="hero-enter border-y border-outline-variant py-gutter-sm"
                                style={{ animationDelay: "150ms" }}
                            >
                                <p className="font-label text-label-md text-on-surface uppercase">
                                    {profile.interestLine}
                                </p>
                            </div>

                            {/* Intro Copy */}
                            <p
                                className="hero-enter font-body text-body-lg text-on-surface-variant max-w-prose text-pretty"
                                style={{ animationDelay: "210ms" }}
                            >
                                {profile.heroDescription}
                            </p>
                        </div>

                        {/* CTA & Location Metadata */}
                        <div
                            className="hero-enter flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-md border-t border-outline-variant"
                            style={{ animationDelay: "270ms" }}
                        >
                            <div className="flex flex-wrap items-center gap-gutter-sm">
                                <a
                                    href="#kontak"
                                    className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-gutter-md rounded-sm border border-primary hover:bg-on-surface-variant transition-colors duration-state-change ease-state-change"
                                >
                                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                                        mail
                                    </span>
                                    <span className="font-label text-label-lg uppercase">Contact Me</span>
                                </a>
                                <a
                                    href={profile.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center justify-center gap-gutter-sm bg-surface-container-lowest text-on-surface px-gutter-lg py-gutter-md rounded-sm border border-outline-variant hover:border-primary hover:bg-surface-container-low transition-colors duration-state-change ease-state-change"
                                >
                                    <span className="font-label text-label-lg uppercase">LinkedIn</span>
                                    <span
                                        className="material-symbols-outlined text-title-lg transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        aria-hidden="true"
                                    >
                                        north_east
                                    </span>
                                </a>
                            </div>

                            <div className="flex flex-wrap items-center gap-gutter-md">
                                <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-on-surface-variant uppercase">
                                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                                        location_on
                                    </span>
                                    {profile.location}
                                </span>
                                <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-on-surface-variant uppercase">
                                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                                        school
                                    </span>
                                    ITERA
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right 1 Column: Portrait / Field Survey Frame */}
                    <div
                        className="hero-enter lg:col-span-1 flex flex-col justify-between bg-surface-container-low"
                        style={{ animationDelay: "160ms" }}
                    >
                        <div className="relative flex-1 aspect-[4/5] lg:aspect-auto lg:min-h-[300px] overflow-hidden flex flex-col">
                            <AutoAssetImage
                                primarySrc={profile.heroImage}
                                suggestedFile={profile.heroImagePlaceholder.suggestedFile}
                                alt={profile.fullName}
                                onPreview={setPreviewImg}
                                containerClassName="absolute inset-0 h-full w-full"
                                imgClassName="h-full w-full object-cover object-top"
                                fallback={
                                    <div className="flex h-full w-full flex-col items-center justify-center p-gutter-lg text-center bg-surface-container-low">
                                        <span className="material-symbols-outlined text-headline-lg text-on-surface-variant mb-gutter-sm" aria-hidden="true">
                                            person
                                        </span>
                                        <p className="font-label text-label-sm text-on-surface uppercase">
                                            {profile.heroImagePlaceholder.label}
                                        </p>
                                        <p className="mt-gutter-xs border border-outline-variant bg-surface-container-lowest px-gutter-sm py-gutter-xs font-label text-label-sm text-on-surface-variant">
                                            {profile.heroImagePlaceholder.suggestedFile}
                                        </p>
                                    </div>
                                }
                            />
                        </div>
                        <div className="p-gutter-md border-t border-outline-variant bg-surface-container-lowest">
                            <p className="font-label text-label-sm text-on-surface uppercase">
                                FIG 01 · PROFILE M. RAFFI RIZKY A.
                            </p>
                            <p className="font-body text-body-md text-on-surface-variant mt-gutter-xs">
                                Survei Terestris &amp; Pengukuran Total Station
                            </p>
                        </div>
                    </div>
                </section>

                {/* Band 2: Obsidian Specimen Plate — Topographic Contour Terrain + 01 · PROFIL */}
                <section
                    id="profil"
                    aria-label="Profil dan Fokus Profesional"
                    className="grid grid-cols-1 lg:grid-cols-4 bg-surface-obsidian text-on-surface-obsidian border-x border-b border-outline-variant"
                >
                    {/* Left 2 Columns: Generative 3D Topographic Contour Terrain Device */}
                    <Reveal className="lg:col-span-2 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-outline">
                        <div className="p-gutter-md border-b border-outline flex items-center justify-between">
                            <span className="font-label text-label-sm text-surface-container-high uppercase">
                                TERRAIN MODEL · TOPOGRAPHIC CONTOUR
                            </span>
                            <span className="font-label text-label-sm text-surface-container-high uppercase tabular-nums">
                                5.3971° S / 105.2668° E
                            </span>
                        </div>
                        <div className="flex-1 flex items-center justify-center p-gutter-md bg-surface-obsidian">
                            <TerrainContourSvg />
                        </div>
                        <div className="p-gutter-md border-t border-outline grid grid-cols-2 gap-gutter-md">
                            <div>
                                <span className="font-label text-label-sm text-surface-container-high uppercase block">
                                    PENDIDIKAN
                                </span>
                                <span className="font-body text-body-md text-on-surface-obsidian mt-gutter-xs block">
                                    {education.program} — ITERA
                                </span>
                            </div>
                            <div>
                                <span className="font-label text-label-sm text-surface-container-high uppercase block">
                                    DOMISILI
                                </span>
                                <span className="font-body text-body-md text-on-surface-obsidian mt-gutter-xs block">
                                    {profile.location}
                                </span>
                            </div>
                        </div>
                    </Reveal>

                    {/* Right 2 Columns: 01 · PROFIL Narrative */}
                    <Reveal delay={70} className="lg:col-span-2 p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                        <div className="flex flex-col gap-gutter-md">
                            <div className="flex items-center gap-gutter-sm">
                                <span className="font-label text-label-md text-surface-container-high uppercase">
                                    01 · PROFIL
                                </span>
                            </div>
                            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface-obsidian text-balance">
                                {about.title} — {about.subtitle}
                            </h2>
                            {about.paragraphs.map((p, idx) => (
                                <p key={idx} className="font-body text-body-md text-surface-container max-w-prose text-pretty">
                                    {p}
                                </p>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-md border-t border-outline">
                            <div>
                                <span className="font-label text-label-sm text-surface-container-high uppercase block">
                                    STATUS
                                </span>
                                <span className="font-body text-body-md text-on-surface-obsidian mt-gutter-xs block">
                                    {education.status}
                                </span>
                            </div>
                            <div>
                                <span className="font-label text-label-sm text-surface-container-high uppercase block">
                                    FOKUS UTAMA
                                </span>
                                <span className="font-body text-body-md text-on-surface-obsidian mt-gutter-xs block">
                                    Survei Lapangan, Pemetaan &amp; Infrastruktur
                                </span>
                            </div>
                        </div>
                    </Reveal>
                </section>

                {/* Band 3: 02 · PENGALAMAN KERJA, PROYEK & FREELANCE */}
                <section
                    id="pengalaman"
                    aria-label="Pengalaman Kerja, Proyek dan Freelance"
                    className="border-x border-b border-outline-variant bg-surface-container-lowest"
                >
                    {/* Ruled Section Header */}
                    <Reveal className="p-gutter-lg md:p-gutter-xl bg-surface-container-low border-b border-outline-variant flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
                        <div>
                            <span className="font-label text-label-md text-on-surface-variant uppercase block mb-gutter-xs">
                                02 · PENGALAMAN KERJA, PROYEK &amp; FREELANCE
                            </span>
                            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                                Work &amp; Project Experience
                            </h2>
                        </div>
                        <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
                            Dikelompokkan secara terstruktur antara pengalaman magang (kerja praktik), proyek survei lapangan, dan pekerjaan freelance independen.
                        </p>
                    </Reveal>

                    {/* 2x2 Architectural Title-Block Experience Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        {allExperiences.map((exp, idx) => {
                            const isLeftCol = idx % 2 === 0;
                            const isBottomRow = idx >= allExperiences.length - 2;
                            const borderClasses = [
                                !isBottomRow ? "border-b" : idx === allExperiences.length - 2 ? "border-b lg:border-b-0" : "",
                                isLeftCol ? "lg:border-r" : "",
                                "border-outline-variant",
                            ]
                                .filter(Boolean)
                                .join(" ");

                            return (
                                <Reveal key={exp.id} delay={Math.min((idx % 2) * 70, 140)} className={`flex ${borderClasses}`}>
                                    <article className="group w-full bg-surface-container-lowest flex flex-col justify-between transition-colors duration-state-change ease-state-change hover:bg-surface-container-low/40">
                                        <header className="p-gutter-lg border-b border-outline-variant flex flex-col gap-gutter-sm">
                                            <div className="flex items-center justify-between gap-gutter-sm">
                                                <span
                                                    role="status"
                                                    className="inline-flex items-center px-gutter-sm py-gutter-xs bg-surface-container-low text-on-surface border border-outline-variant rounded-sm transition-colors duration-state-change group-hover:border-primary"
                                                >
                                                    <span className="font-label text-label-sm uppercase">
                                                        {exp.badgeLabel}
                                                    </span>
                                                </span>
                                                <span className="font-label text-label-sm text-on-surface-variant uppercase tabular-nums">
                                                    EXP · {exp.number}
                                                </span>
                                            </div>
                                            <h3 className="font-headline text-headline-md text-on-surface">
                                                {exp.title}
                                            </h3>
                                            <p className="font-label text-label-md text-on-surface-variant uppercase">
                                                {exp.organization} · {exp.location}
                                            </p>
                                        </header>

                                        <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                                            <p className="font-body text-body-md text-on-surface-variant text-pretty">
                                                {exp.description}
                                            </p>
                                            <div className="pt-gutter-sm border-t border-outline-variant">
                                                <span className="font-label text-label-sm text-on-surface uppercase block mb-gutter-sm">
                                                    KEGIATAN &amp; TANGGUNG JAWAB
                                                </span>
                                                <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-on-surface-variant">
                                                    {exp.responsibilities.map((item, i) => (
                                                        <li key={i} className="flex items-start gap-gutter-sm">
                                                            <span className="font-label text-label-sm text-on-surface mt-gutter-xs">
                                                                —
                                                            </span>
                                                            <span>{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <AutoAssetImage
                                                primarySrc={exp.image}
                                                suggestedFile={exp.imagePlaceholder?.suggestedFile}
                                                alt={exp.title}
                                                onPreview={setPreviewImg}
                                                containerClassName="mt-gutter-xs h-44 border border-outline-variant bg-surface-container-low"
                                                imgClassName="h-full w-full object-cover object-center"
                                                fallback={null}
                                            />
                                        </div>
                                    </article>
                                </Reveal>
                            );
                        })}
                    </div>
                </section>

                {/* Band 4: 03 · DOKUMENTASI PEKERJAAN */}
                <section
                    id="dokumentasi"
                    aria-label="Dokumentasi Pekerjaan"
                    className="border-x border-b border-outline-variant bg-surface-container-lowest"
                >
                    {/* Ruled Section Header */}
                    <Reveal className="p-gutter-lg md:p-gutter-xl bg-surface-container-low border-b border-outline-variant flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
                        <div>
                            <span className="font-label text-label-md text-on-surface-variant uppercase block mb-gutter-xs">
                                03 · DOKUMENTASI PEKERJAAN
                            </span>
                            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                                Project Documentation
                            </h2>
                        </div>
                        <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
                            Arsip visual kegiatan pengukuran lapangan, pengoperasian instrumen ukur, peta topografi, gambar teknik CAD, dan analisis spasial.
                        </p>
                    </Reveal>

                    {/* 3-Column Modular Documentation Plates */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                        {documentation.map((doc, idx) => {
                            const borderClasses = [
                                idx < 3 ? "border-b" : idx < 4 ? "border-b lg:border-b-0" : idx === 4 ? "border-b md:border-b-0" : "",
                                idx % 2 === 0 ? "md:border-r" : "md:border-r-0",
                                idx % 3 !== 2 ? "lg:border-r" : "lg:border-r-0",
                                "border-outline-variant",
                            ]
                                .filter(Boolean)
                                .join(" ");

                            return (
                                <Reveal key={doc.id} delay={Math.min((idx % 3) * 60, 120)} className={`flex ${borderClasses}`}>
                                    <article className="w-full flex flex-col transition-colors duration-state-change hover:bg-surface-container-low/40">
                                        {renderDocVisual(doc)}
                                        <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                                            <span className="font-label text-label-sm text-on-surface-variant uppercase">
                                                {docTags[idx] || `DOC-0${idx + 1}`}
                                            </span>
                                            <h3 className="font-title text-title-lg text-on-surface">
                                                {doc.title}
                                            </h3>
                                            <p className="font-body text-body-md text-on-surface-variant">
                                                {doc.caption}
                                            </p>
                                        </div>
                                    </article>
                                </Reveal>
                            );
                        })}
                    </div>
                </section>

                {/* Band 5: 04 · PENDIDIKAN & KEAHLIAN TEKNIS */}
                <section
                    id="keahlian"
                    aria-label="Pendidikan dan Keahlian Teknis"
                    className="grid grid-cols-1 lg:grid-cols-4 border-x border-b border-outline-variant bg-surface-container-lowest"
                >
                    {/* Pendidikan */}
                    <Reveal className="p-gutter-lg bg-surface-container-low border-b lg:border-b-0 lg:border-r border-outline-variant flex flex-col justify-between gap-gutter-md">
                        <div>
                            <span className="font-label text-label-md text-on-surface-variant uppercase block mb-gutter-xs">
                                04 · PENDIDIKAN
                            </span>
                            <h2 className="font-headline text-headline-md text-on-surface">
                                {education.program}
                            </h2>
                            <p className="font-body text-body-md text-on-surface mt-gutter-xs">
                                {education.institution}
                            </p>
                        </div>
                        <div className="pt-gutter-md border-t border-outline-variant">
                            <p className="font-label text-label-sm text-on-surface-variant uppercase">
                                {education.status} · {education.location}
                            </p>
                        </div>
                    </Reveal>

                    {/* Skill Groups (3 Columns) */}
                    {skillGroups.map((grp, idx) => (
                        <Reveal
                            key={grp.group}
                            delay={(idx + 1) * 55}
                            className={`p-gutter-lg flex flex-col gap-gutter-md ${idx < skillGroups.length - 1
                                    ? "border-b lg:border-b-0 lg:border-r border-outline-variant"
                                    : ""
                                }`}
                        >
                            <span className="font-label text-label-sm text-on-surface-variant uppercase">
                                {grp.group}
                            </span>
                            <div className="flex flex-wrap gap-gutter-sm">
                                {grp.items.map((skill) => (
                                    <span
                                        key={skill}
                                        className="inline-flex items-center px-gutter-md py-gutter-sm bg-surface-container-low text-on-surface border border-outline-variant rounded-sm font-label text-label-md uppercase transition-all duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-primary hover:bg-surface-container-lowest"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </Reveal>
                    ))}
                </section>

                {/* Band 6: Obsidian Contact Plate & Footer */}
                <footer
                    id="kontak"
                    className="bg-surface-obsidian text-on-surface-obsidian border-x border-b border-outline-variant"
                >
                    <Reveal className="p-gutter-lg md:p-gutter-xl border-b border-outline flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
                        <div>
                            <span className="font-label text-label-sm text-surface-container-high uppercase block mb-gutter-xs">
                                CONTACT INFORMATION
                            </span>
                            <h2 className="font-headline text-headline-md text-on-surface-obsidian">
                                Siap Berkolaborasi untuk Survei &amp; Proyek Infrastruktur
                            </h2>
                            {contact?.closingStatement && (
                                <p className="font-body text-body-md text-surface-container mt-gutter-xs max-w-2xl">
                                    {contact.closingStatement}
                                </p>
                            )}
                        </div>
                        <a
                            href={profile.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group shrink-0 inline-flex items-center justify-center gap-gutter-sm bg-surface-container-lowest text-on-surface px-gutter-lg py-gutter-md rounded-sm border border-surface-container-lowest hover:bg-surface-container transition-colors duration-state-change ease-state-change"
                        >
                            <span className="font-label text-label-lg uppercase">Hubungi via LinkedIn</span>
                            <span
                                className="material-symbols-outlined text-title-lg transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                            >
                                north_east
                            </span>
                        </a>
                    </Reveal>

                    <div className="grid grid-cols-1 md:grid-cols-3 border-b border-outline">
                        <a
                            href={profile.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group p-gutter-lg border-b md:border-b-0 md:border-r border-outline hover:bg-on-surface-variant transition-colors duration-state-change ease-state-change flex items-center justify-between"
                        >
                            <div>
                                <span className="font-label text-label-sm text-surface-container-high uppercase block">
                                    LINKEDIN
                                </span>
                                <span className="font-body text-body-md text-on-surface-obsidian mt-gutter-xs block">
                                    {profile.displayName}
                                </span>
                            </div>
                            <span
                                className="material-symbols-outlined text-title-lg text-surface-container-high transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                            >
                                north_east
                            </span>
                        </a>

                        {profile.email ? (
                            <a
                                href={`mailto:${profile.email.trim()}`}
                                className="group p-gutter-lg border-b md:border-b-0 md:border-r border-outline hover:bg-on-surface-variant transition-colors duration-state-change ease-state-change flex items-center justify-between"
                            >
                                <div>
                                    <span className="font-label text-label-sm text-surface-container-high uppercase block">
                                        EMAIL
                                    </span>
                                    <span className="font-body text-body-md text-on-surface-obsidian mt-gutter-xs block">
                                        {profile.email.trim()}
                                    </span>
                                </div>
                                <span
                                    className="material-symbols-outlined text-title-lg text-surface-container-high transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    aria-hidden="true"
                                >
                                    mail
                                </span>
                            </a>
                        ) : (
                            <div className="p-gutter-lg border-b md:border-b-0 md:border-r border-outline flex items-center justify-between">
                                <div>
                                    <span className="font-label text-label-sm text-surface-container-high uppercase block">
                                        EMAIL
                                    </span>
                                    <span className="font-body text-body-md text-surface-container mt-gutter-xs block">
                                        Isi <code className="font-label text-label-sm text-on-surface-obsidian">profile.email</code> di portfolioData.js
                                    </span>
                                </div>
                                <span className="material-symbols-outlined text-title-lg text-outline" aria-hidden="true">
                                    mail
                                </span>
                            </div>
                        )}

                        {profile.whatsapp ? (() => {
                            const waDigits = profile.whatsapp.replace(/\D/g, "").replace(/^0/, "62");
                            return (
                                <a
                                    href={`https://wa.me/${waDigits}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group p-gutter-lg hover:bg-on-surface-variant transition-colors duration-state-change ease-state-change flex items-center justify-between"
                                >
                                    <div>
                                        <span className="font-label text-label-sm text-surface-container-high uppercase block">
                                            WHATSAPP
                                        </span>
                                        <span className="font-body text-body-md text-on-surface-obsidian mt-gutter-xs block">
                                            +{waDigits}
                                        </span>
                                    </div>
                                    <span
                                        className="material-symbols-outlined text-title-lg text-surface-container-high transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        aria-hidden="true"
                                    >
                                        chat
                                    </span>
                                </a>
                            );
                        })() : (
                            <div className="p-gutter-lg flex items-center justify-between">
                                <div>
                                    <span className="font-label text-label-sm text-surface-container-high uppercase block">
                                        WHATSAPP
                                    </span>
                                    <span className="font-body text-body-md text-surface-container mt-gutter-xs block">
                                        Isi <code className="font-label text-label-sm text-on-surface-obsidian">profile.whatsapp</code> di portfolioData.js
                                    </span>
                                </div>
                                <span className="material-symbols-outlined text-title-lg text-outline" aria-hidden="true">
                                    chat
                                </span>
                            </div>
                        )}
                    </div>

                    <div className="px-gutter-lg py-gutter-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm">
                        <span className="font-label text-label-sm text-surface-container-high uppercase">
                            {profile.institution} · {profile.location}
                        </span>
                        <span className="font-label text-label-sm text-surface-container-high uppercase">
                            Geomatics Engineering Portfolio
                        </span>
                    </div>
                </footer>
            </main>

            {/* Image Preview Modal */}
            {previewImg && (
                <div
                    className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-gutter-md"
                    onClick={() => setPreviewImg(null)}
                    role="dialog"
                    aria-modal="true"
                >
                    <div
                        className="modal-panel relative max-h-[90vh] max-w-4xl overflow-hidden border border-outline bg-surface-container-lowest p-gutter-sm"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between px-gutter-sm py-gutter-xs border-b border-outline-variant mb-gutter-sm">
                            <span className="font-label text-label-sm text-on-surface uppercase">
                                {previewImg.title}
                            </span>
                            <button
                                type="button"
                                onClick={() => setPreviewImg(null)}
                                className="p-gutter-xs text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors duration-state-change"
                                aria-label="Tutup"
                            >
                                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                                    close
                                </span>
                            </button>
                        </div>
                        <img
                            src={previewImg.src}
                            alt={previewImg.title}
                            className="max-h-[78vh] w-auto object-contain"
                        />
                    </div>
                </div>
            )}
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
