import { useRef, useState } from "react";

const projects = [
  {
    id: "01",
    title: "Moodle & Asesmen Sekolah",
    category: "LMS & Operasional EdTech",
    context: "SMAN 28 Bandung",
    cover: "ASAS",
    color: "bg-[#712e3c]",
    image: "/images/proyek-asas.jpg",
    brief:
      "Sekolah membutuhkan alur asesmen digital untuk pelaksanaan ASAS, dengan pengelolaan kelas dan ujian dalam satu LMS.",
    description:
      "Mengelola operasional Moodle untuk ASAS sekaligus mengajar Informatika kelas X melalui Gerakan Mahasiswa Mengajar (Gema Jabar).",
    deliverable: "Moodle digunakan untuk mendukung pelaksanaan ASAS di SMAN 28 Bandung.",
    scope: "Operasional Moodle untuk ujian ASAS dan pengajaran Informatika kelas X.",
  },
  {
    id: "02",
    title: "AWARE: Literacy Adventure with Milo",
    category: "Desain Pembelajaran & Prototipe Web",
    context: "Gim literasi digital",
    cover: "AWARE",
    color: "bg-[#263955]",
    image: "/images/proyek-aware.jpg",
    brief:
      "Materi literasi perlu memberi kesempatan untuk berlatih dalam konteks, bukan hanya membaca penjelasan.",
    description:
      "Menghubungkan tujuan belajar dengan alur cerita dan skenario petualangan Milo. Skenario memberi konteks untuk memahami informasi sebelum menentukan respons.",
    deliverable:
      "Prototipe gim literasi berbasis skenario dengan React, TypeScript, dan narasi suara berbahasa Inggris.",
    scope: "Gim berskenario yang menghubungkan alur cerita dengan tujuan pembelajaran.",
    youtubeUrl: "https://youtu.be/W6s3N0bm1N0",
  },
  {
    id: "03",
    title: "Luna Edutech",
    category: "Kurikulum & Produk EdTech",
    context: "Bimbingan belajar untuk usia 5–12 tahun",
    cover: "LUNA",
    color: "bg-[#35445d]",
    image: "/images/proyek-luna.png",
    brief:
      "Anak usia 5–12 tahun membutuhkan materi yang sesuai dengan kemampuan mereka dan cara untuk mendokumentasikan kemajuan.",
    description:
      "Menyusun kerangka kurikulum tiga tingkat dan merancang penggunaan rekaman audio sebagai bukti perkembangan belajar.",
    deliverable:
      "Rancangan platform bimbingan belajar daring dengan jalur belajar tiga tingkat dan pelacakan progres berbasis audio.",
    scope: "Kurikulum tiga tingkat dan pelacakan progres berbasis audio.",
  },
  {
    id: "04",
    title: "Inisiatif Pelatihan Guru",
    category: "L&D & Fasilitasi",
    context: "Dua kegiatan · Subang & Kabupaten Bandung",
    cover: "L&D",
    color: "bg-[#5b2d40]",
    image: "/images/proyek-ld.png",
    brief:
      "Guru SD membutuhkan pengenalan coding dasar yang praktis dan mudah diikuti dan juga pengenalan dan penggunaan teknologi edukasi, termasuk bagi peserta yang baru pertama kali belajar coding serta guru yang masih awam dengan teknologi edukasi.",
    description:
      "Pengalaman saya mencakup koordinasi pelatihan guru dan fasilitator coding dasar bagi guru SD di Kabupaten Bandung.",
    deliverable:
      "Dua kegiatan pelatihan guru: satu dalam program P2M Desa Cibuluh Kec. Tanjungsiang Kab. Subang dan satu bersama dosen di Kabupaten Bandung yang Bertempat di Soreang.",
    scope: "Dua kegiatan: P2M di Subang dan pelatihan bersama dosen di Kabupaten Bandung.",
    sessions: [
      {
        title: "Pelatihan Guru · P2M Subang",
        description: "Pelatihan guru yang berlangsung sebagai bagian dari program P2M di Subang dengan fokus pada penggunaan teknologi edukasi seperti Interactive Flat Panel (IFP).",
      },
      {
        title: "Pelatihan Guru · Kabupaten Bandung",
        description:
          "Kegiatan pelatihan guru yang saya ikuti bersama dosen di Kabupaten Bandung dengan fokus pada pengenalan coding dasar bagi guru SD, termasuk bagi peserta yang baru pertama kali belajar coding.",
      },
    ],
  },
] as const;

type Project = (typeof projects)[number];

const nav = [
  ["Tentang", "#tentang"],
  ["Karya", "#karya"],
  ["Pengalaman", "#pengalaman"],
  ["Kompetensi", "#tools"],
  ["Kontak", "#kontak"],
];

const capabilities = [
  {
    title: "Instructional Design & L&D",
    text: "Penyusunan kurikulum, microlearning, evaluasi belajar, dan fasilitasi pelatihan.",
  },
  {
    title: "LMS & EdTech Operations",
    text: "Perancangan dan pengelolaan Moodle untuk kegiatan pembelajaran serta asesmen sekolah.",
  },
  {
    title: "Interactive Prototyping",
    text: "Merancang media pembelajaran interaktif digital (web, Articulate, Genially) dan non-digital (modul cetak, simulasi, serta alat peraga).",
  },
  {
    title: "Research & Data",
    text: "Menerapkan metode Educational Design Research (EDR) dan model ADDIE, menyusun instrumen evaluasi, serta mengolah data kuantitatif dengan SPSS.",
  },
];

const timeline = [
  {
    area: "Pengajaran",
    role: "Pengajar Informatika & Pengelola LMS",
    team: "SMAN 28 Bandung · Gema Jabar",
    text: "Mengajar Informatika kelas X dan mengelola Moodle untuk asesmen ASAS.",
  },
  {
    area: "Organisasi",
    role: "Kepala Divisi Pendidikan & Ketua Pelaksana Studi Komparasi (Stukom)",
    team: "HIMA Tekpend UPI",
    text: "Memimpin Divisi Pendidikan dan mengoordinasikan pelaksanaan Stukom.",
  },
  {
    area: "Pengabdian",
    role: "Koordinator Pelatihan Guru / Fasilitator",
    team: "Subang & Kabupaten Bandung",
    text: "Terlibat dalam dua kegiatan pelatihan guru: P2M di Subang dan pelatihan bersama dosen di Kabupaten Bandung.",
  },
];

const stack = [
  {
    label: "Hard Skills",
    tools: ["Instructional Design & Microlearning", "LMS Administration", "Curriculum & Evaluation Design", "Learning Media Prototyping (Digital & Non-Digital)", "Educational Design Research (EDR)/ADDIE",],
  },
  { label: "Soft Skills", tools: ["Training & Onboarding Facilitation", "Stakeholder & Program Coordination", "Analytical Thinking & Problem Solving", "Cross-Functional Collaboration", "Adaptability & Strategic Planning"] },
  {
    label: "Productivity & Data",
    tools: ["Google Workspace", "Microsoft Office", "Figma", "Canva", "SPSS", "Html/CSS/JavaScript Basics"],
  },
];

const shell = "mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-[6.25%]";
const eyebrow = "font-mono text-sm tracking-[0.12em] uppercase";
const backgroundAudioSrc = "/audio/ambient.mp3";
const display =
  "font-display text-[clamp(2.5rem,6.2vw,5.5rem)] leading-[1.04] tracking-[-0.018em] uppercase";
const primary =
  "inline-flex min-h-12 items-center justify-center gap-6 bg-wine px-5 text-sm font-semibold text-white transition-colors hover:bg-[#a43649]";

function Icon({
  kind = "diagonal",
  className = "size-4",
}: {
  kind?: "diagonal" | "down" | "up" | "close" | "spark";
  className?: string;
}) {
  const paths = {
    diagonal: "M5 15 15 5M6 5h9v9",
    down: "M10 3v14m-5-5 5 5 5-5",
    up: "M10 17V3m-5 5 5-5 5 5",
    close: "m5 5 10 10M15 5 5 15",
    spark: "M10 0v20M0 10h20M3 3l14 14M17 3 3 17",
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={paths[kind]} />
    </svg>
  );
}

function ProjectArtwork({ project }: { project: Project }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`relative flex h-full min-h-32 w-full items-end overflow-hidden px-5 pb-4 sm:px-7 sm:pb-6 ${project.color}`}
    >
      {!imgError && project.image ? (
        <img
          src={project.image}
          alt={`Tampilan proyek ${project.title}`}
          loading="lazy"
          onError={() => setImgError(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      ) : null}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#090d16]/85 via-[#090d16]/30 to-transparent"
      />
      <span className="relative z-10 font-display text-[clamp(2.35rem,6vw,5.1rem)] leading-none tracking-tight text-paper">
        {project.cover}
      </span>
    </div>
  );
}

function Motif({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 158"
      fill="none"
      className={`pointer-events-none ${className}`}
    >
      <g transform="translate(3 116) rotate(-44)" stroke="currentColor" strokeWidth="1.5">
        <rect x="0" y="0" width="151" height="19" rx="9.5" />
        <rect x="28" y="30" width="193" height="19" rx="9.5" />
        <rect x="77" y="60" width="107" height="19" rx="9.5" />
        <circle cx="37.5" cy="39.5" r="9.5" />
        <circle cx="174.5" cy="69.5" r="9.5" />
      </g>
    </svg>
  );
}

function SectionLabel({
  index,
  children,
  light = false,
}: {
  index: string;
  children: string;
  light?: boolean;
}) {
  return (
    <div
      className={`${eyebrow} flex items-center gap-2.5 ${light ? "text-wine" : "text-[#f4bac4]"}`}
    >
      <span>{index}</span>
      <span aria-hidden="true">/</span>
      <span>{children}</span>
    </div>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (button: HTMLButtonElement) => void;
}) {
  return (
    <article>
      <button
        type="button"
        onClick={(event) => onOpen(event.currentTarget)}
        aria-haspopup="dialog"
        className="group block w-full cursor-pointer text-left"
      >
        <div className="relative aspect-[2] overflow-hidden">
          <ProjectArtwork project={project} />
          <span className="absolute top-0 left-0 z-10 bg-paper px-3 py-2 font-mono text-xs text-ink">
            {project.id} / Studi kasus
          </span>
        </div>
        <div className="flex items-start justify-between gap-4 border-b border-[#414858] py-5">
          <div>
            <p className="mb-1 text-sm text-[#e48996]">{project.category}</p>
            <h3 className="font-display text-[clamp(1.65rem,3.1vw,2.5rem)] leading-[1.1] text-paper uppercase">
              {project.title}
            </h3>
            <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-[#c0c5d1]">
              {project.scope}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center border border-[#667084] transition-colors group-hover:border-wine group-hover:bg-wine"
          >
            <Icon />
          </span>
        </div>
      </button>
    </article>
  );
}

export default function App() {
  const [active, setActive] = useState<Project>(projects[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const backgroundAudio = useRef<HTMLAudioElement>(null);

  const [portraitUnavailable, setPortraitUnavailable] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const [videoProjectOpen, setVideoProjectOpen] = useState(false);

  function openProject(project: Project, button: HTMLButtonElement) {
    trigger.current = button;
    setActive(project);
    const hasVideo = "youtubeUrl" in project;
    setVideoProjectOpen(hasVideo);
    if (hasVideo) {
      backgroundAudio.current?.pause();
    }
    dialog.current?.showModal();
  }

  async function toggleBackgroundAudio() {
    const audio = backgroundAudio.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setAudioUnavailable(true);
      }
    } else {
      audio.pause();
    }
  }

  return (
    <div id="atas" className="min-h-screen bg-ink text-paper">
      <audio
        ref={backgroundAudio}
        src={backgroundAudioSrc}
        loop
        preload="none"
        onPlay={() => setAudioEnabled(true)}
        onPause={() => setAudioEnabled(false)}
        onError={() => setAudioUnavailable(true)}
      />
      <div className="fixed right-4 bottom-4 z-20">
        <button
          type="button"
          onClick={toggleBackgroundAudio}
          disabled={audioUnavailable || videoProjectOpen}
          aria-pressed={audioEnabled}
          className="inline-flex min-h-11 items-center gap-2 border border-[#677184] bg-paper px-4 text-sm font-semibold text-ink shadow-lg transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-70"
        >
          {audioUnavailable
            ? "Audio belum tersedia"
            : audioEnabled
              ? "Matikan audio"
              : "Nyalakan audio"}
        </button>
      </div>
      <a
        href="#utama"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-20 focus:bg-ink focus:p-3"
      >
        Lewati ke konten
      </a>
      <header className="border-b border-[#3b4352] bg-[#0c131f]">
        <div
          className={`${shell} flex min-h-[68px] flex-wrap items-center justify-between gap-x-4 gap-y-1 max-sm:pt-2`}
        >
          <a
            href="#atas"
            aria-label="Moh. Reza Akmal Fadhillah, kembali ke awal"
            className="inline-flex min-h-11 shrink-0 items-center gap-3"
          >
            <img src="/images/profil.jpg" alt="" className="size-8 object-cover" />
            <span className={`${eyebrow} font-medium`}>Moh . Reza  Akmal Fadhillah</span>
          </a>
          <nav
            aria-label="Navigasi utama"
            className="flex w-full flex-wrap items-center gap-x-4 sm:w-auto sm:gap-x-6 lg:gap-x-8"
          >
            {nav.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="inline-flex min-h-11 items-center text-sm text-[#c8cad2] transition-colors hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            href="#kontak"
            className="hidden min-h-11 items-center gap-3 border border-[#677184] px-4 text-sm transition-colors hover:border-wine hover:bg-wine lg:inline-flex"
          >
            Ayo berkolaborasi <Icon />
          </a>
        </div>
      </header>

      <main id="utama">
        <section aria-labelledby="judul" className={`${shell} pt-8 pb-6 sm:pt-11`}>
          <div
            className={`${eyebrow} flex flex-wrap justify-between gap-2 border-b border-[#555e70] pb-4 text-[#d0d4de]`}
          >
            <span className="flex items-center gap-2.5">
              <span className="size-2 bg-[#e48996]" aria-hidden="true" /> Portofolio L&amp;D /
              R&amp;D
            </span>
            <span>Teknologi Pendidikan · UPI</span>
          </div>
          <div className="grid items-center gap-9 pt-9 pb-8 md:grid-cols-[1.22fr_1fr] md:gap-8 lg:py-11">
            <div>
              <h1
                id="judul"
                className="font-display text-[clamp(3.15rem,8.7vw,7.85rem)] leading-[0.97] tracking-[-0.02em] uppercase"
              >
                Moh. Reza
                <br />
                Akmal Fadhillah<span className="text-[#e48996]">.</span>
              </h1>
              <p className="mt-5 max-w-md text-lg font-bold sm:text-xl">
                Learning Experience Designer &amp; EdTech Prototyper
              </p>
              <p className="mt-2 max-w-md text-base leading-relaxed text-[#d0d4de]">
                Mahasiswa Teknologi Pendidikan UPI yang merancang pengalaman belajar digital,
                mengelola LMS, dan membangun prototipe media edukasi interaktif baik dalam bentuk digital ataupun non-digital.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                <a href="#karya" className={primary}>
                  Lihat Proyek <Icon kind="down" />
                </a>
                <a
                  href="https://drive.google.com/drive/folders/1aO5lRrnemxIQKEglIKHAhFXoAxHU5cY7?usp=sharing"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center gap-3 border border-[#677184] px-4 text-sm font-semibold transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                >
                  Lihat CV <Icon />
                </a>
              </div>
            </div>
            <figure className="w-full min-w-0 max-w-[470px] justify-self-center md:justify-self-end">
              <div className="relative mr-2 mb-2 isolate">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 translate-x-2 translate-y-2 border border-[#c16f7d]"
                />
                <div className="relative aspect-[1.12] overflow-hidden bg-paper text-ink">
                  {portraitUnavailable ? (
                    <div className="grid h-full place-content-center gap-2 text-center">
                      <span className="font-display text-6xl text-wine" aria-hidden="true">
                        RF
                      </span>
                      <span className="text-sm font-medium">Foto profil tidak tersedia</span>
                    </div>
                  ) : (
                    <img
                      src="/images/profil.jpg"
                      alt="Potret Reza Fadhillah yang paling baru-baru ini diambil pada tahun 2026"
                      width={438}
                      height={433}
                      fetchPriority="high"
                      onError={() => setPortraitUnavailable(true)}
                      className="h-full w-full object-cover object-[center_36%]"
                    />
                  )}
                  <Motif className="absolute top-3 right-3 w-[24%] max-w-28 text-wine sm:top-4 sm:right-4" />
                </div>
              </div>
              <figcaption className={`${eyebrow} mt-5 flex items-center gap-3 text-[#d0d4de]`}>
                <span>Fig. 01 / Potret</span>
                <span aria-hidden="true" className="h-px flex-1 bg-[#555e70]" />
                <span>RF</span>
              </figcaption>
            </figure>
          </div>
          <div
            className={`${eyebrow} flex flex-wrap items-center justify-between gap-2 border-t border-[#555e70] pt-4 text-[#d0d4de]`}
          >
            <span>00 / Pembuka</span>
            <span>Terbuka untuk peluang magang</span>
          </div>
        </section>

        <section id="tentang" aria-labelledby="tentang-judul" className="bg-paper text-ink">
          <div className={`${shell} py-12 sm:py-16`}>
            <div className="grid items-end gap-5 md:grid-cols-[1.22fr_1fr] md:gap-8">
              <div>
                <SectionLabel index="01" light>
                  Profil
                </SectionLabel>
                <h2 id="tentang-judul" className={`${display} mt-4`}>
                  Tentang Saya<span className="text-wine">.</span>
                </h2>
              </div>
              <p className="max-w-lg text-base leading-relaxed text-[#3d4656] sm:text-lg">
                Mahasiswa Teknologi Pendidikan UPI yang menjembatani teori belajar dengan solusi digital yang terukur. Berpengalaman mengelola asesmen berbasis LMS, memfasilitasi pelatihan guru, hingga membangun prototipe media belajar interaktif berbasis digital ataupun non-digital.
              </p>
            </div>
            <h3 className={`${eyebrow} mt-9 mb-3 text-wine`}>Keahlian inti</h3>
            <ul className="grid gap-5 border-t border-[#a19d95] pt-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {capabilities.map(({ title, text }, index) => (
                <li key={title} className="grid grid-cols-[auto_1fr] gap-3.5">
                  <span className="grid size-8 place-items-center rounded-full bg-ink font-mono text-xs text-paper">
                    0{index + 1}
                  </span>
                  <div>
                    <h4 className="font-display text-xl uppercase">{title}</h4>
                    <p className="mt-1.5 max-w-[33ch] text-sm leading-relaxed text-[#3d4656]">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="karya" aria-labelledby="karya-judul" className={`${shell} py-12 sm:py-16`}>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 sm:mb-9">
            <div>
              <SectionLabel index="02">Featured Projects</SectionLabel>
              <h2 id="karya-judul" className={`${display} mt-3`}>
                Proyek Pilihan<span className="text-[#e48996]">.</span>
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#c0c5d1]">
                Studi kasus dari kelas, LMS, pengembangan produk, dan pelatihan guru. Buka tiap
                proyek untuk melihat tantangan, peran, dan hasilnya.
              </p>
            </div>
            <p className={`${eyebrow} pb-1 text-[#c0c5d1]`}>
              [ {String(projects.length).padStart(2, "0")} Proyek ]
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 sm:gap-6">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={(button) => openProject(project, button)}
              />
            ))}
          </div>
        </section>

        <section id="pengalaman" aria-labelledby="pengalaman-judul" className="bg-paper text-ink">
          <div className={`${shell} relative py-12 sm:py-16`}>
            <Motif className="absolute top-11 right-12 hidden w-32 text-wine lg:block" />
            <SectionLabel index="03" light>
              Timeline
            </SectionLabel>
            <h2
              id="pengalaman-judul"
              className="mt-4 max-w-[18ch] font-display text-[clamp(2rem,5.3vw,4.65rem)] leading-[1.04] tracking-[-0.02em] uppercase"
            >
              Pengalaman &amp; Kepemimpinan<span className="text-wine">.</span>
            </h2>
            <ol className="mt-8 ml-4 grid border-l border-[#a19d95] md:ml-0 md:grid-cols-3 md:gap-7 md:border-t md:border-l-0">
              {timeline.map(({ area, role, team, text }, index) => (
                <li
                  key={role}
                  className="relative pb-7 pl-8 last:pb-0 md:pt-8 md:pr-4 md:pb-0 md:pl-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 -left-4 grid size-8 place-items-center rounded-full bg-ink font-mono text-xs text-paper md:-top-4 md:left-0"
                  >
                    0{index + 1}
                  </span>
                  <p className={`${eyebrow} mb-2 pt-1 text-wine md:pt-0`}>{area}</p>
                  <h3 className="font-display text-2xl uppercase">{role}</h3>
                  <p className="mt-1 text-sm font-semibold">{team}</p>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#3d4656]">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="tools" aria-labelledby="tools-judul" className={`${shell} py-12 sm:py-16`}>
          <SectionLabel index="04">KOMPETENSI</SectionLabel>
          <h2 id="tools-judul" className={`${display} mt-3`}>
            skill &amp; capabilities<span className="text-[#e48996]">.</span>
          </h2>
          <div className="mt-7 grid gap-3 md:grid-cols-3">
            {stack.map(({ label, tools }) => (
              <div key={label} className="border border-[#495163] p-5">
                <h3 className="font-display text-xl uppercase">{label}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {tools.map((tool) => (
                    <li key={tool} className="border border-[#677184] px-3 py-1.5 text-sm">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="kontak" aria-labelledby="kontak-judul" className="bg-wine">
          <div className={`${shell} relative isolate overflow-hidden py-12 sm:py-16`}>
            <Motif className="absolute top-1/2 right-[6%] -z-10 hidden w-[24%] max-w-[290px] -translate-y-1/2 text-[#f4bac4] lg:block" />
            <SectionLabel index="05">Kontak</SectionLabel>
            <h2 id="kontak-judul" className={`${display} mt-4 max-w-[13ch]`}>
              Mari terhubung<span className="text-[#f4bac4]">.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white">
              Terbuka untuk peluang magang L&amp;D, People & Talent Development (HR), R&amp;D, dan EdTech.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="mailto:fadhillah98@upi.edu"
                className="inline-flex min-h-12 items-center gap-6 border border-[#f4bac4] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#f4bac4] hover:text-ink"
              >
                fadhillah98@upi.edu <Icon />
              </a>
              <a
                href="https://www.linkedin.com/in/reza-akmal-fadhillah-8b778b31b"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center gap-6 border border-[#f4bac4] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#f4bac4] hover:text-ink"
              >
                Profil LinkedIn <Icon />
              </a>
              <a
                href="https://github.com/fadhillah98-hub"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center gap-6 border border-[#f4bac4] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#f4bac4] hover:text-ink"
              >
                Profil GitHub <Icon />
              </a>
              <a
                href="https://drive.google.com/drive/folders/1aO5lRrnemxIQKEglIKHAhFXoAxHU5cY7?usp=sharing"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center gap-6 bg-paper px-5 text-sm font-semibold text-ink transition-colors hover:bg-white"
              >
                Lihat CV <Icon />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#282f3f]">
        <div
          className={`${shell} flex flex-wrap items-center justify-between gap-x-4 py-3 text-sm text-[#c0c5d1]`}
        >
          <p>© {new Date().getFullYear()} Moh . Reza Akmal Fadhillah · Portofolio</p>
          <a href="#atas" className="inline-flex min-h-11 items-center gap-2 hover:text-white">
            Kembali ke atas <Icon kind="up" />
          </a>
        </div>
      </footer>

      <dialog
        ref={dialog}
        onClose={() => {
          setVideoProjectOpen(false);
          trigger.current?.focus();
        }}
        aria-labelledby="proyek-judul"
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[640px] overflow-y-auto border border-[#495163] bg-ink p-0 text-[#f4eee8] backdrop:bg-[#060911]/85"
      >
        <div className="flex justify-between gap-5 px-5 py-4 sm:px-7">
          <SectionLabel index={active.id}>{active.category}</SectionLabel>
          <form method="dialog">
            <button
              aria-label="Tutup detail proyek"
              className="grid size-11 place-items-center border border-[#495163] hover:bg-[#8e293a]"
            >
              <Icon kind="close" />
            </button>
          </form>
        </div>
        <div className="aspect-[2.5]">
          <ProjectArtwork project={active} />
        </div>
        <div className="p-5 sm:p-7">
          <h2 id="proyek-judul" className="font-display text-4xl uppercase">
            {active.title}
          </h2>
          <p className="mt-2 text-sm text-[#e48996]">{active.context}</p>
          <dl className="mt-5 grid gap-4 border-t border-[#303746] pt-4 text-base leading-relaxed">
            {[
              ["Tantangan", active.brief],
              ["Peran & Proses", active.description],
              ["Solusi & Hasil", active.deliverable],
            ].map(([label, text]) => (
              <div key={label}>
                <dt className="font-semibold">{label}</dt>
                <dd className="mt-1 text-[#c0c5d1]">{text}</dd>
              </div>
            ))}
          </dl>
          {active.id === "04" && (
            <ol
              aria-label="Dua kegiatan pelatihan guru"
              className="mt-5 grid list-decimal gap-3 border-t border-[#303746] pt-4 pl-6 text-sm marker:text-[#f4bac4]"
            >
              {active.sessions.map(({ title, description }) => (
                <li key={title}>
                  <h3 className="text-base font-semibold">{title}</h3>
                  <p className="mt-1 leading-relaxed text-[#c0c5d1]">{description}</p>
                </li>
              ))}
            </ol>
          )}
          {"youtubeUrl" in active && (
            <div className="mt-6 border-t border-[#303746] pt-5">
              <p className={`${eyebrow} mb-3 text-[#f4bac4]`}>Video proyek</p>
              <div className="aspect-video overflow-hidden border border-[#495163] bg-black">
                <iframe
                  src="https://www.youtube-nocookie.com/embed/W6s3N0bm1N0"
                  title="Video proyek AWARE: Literacy Adventure with Milo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
              <a
                href={active.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex min-h-11 items-center gap-3 border border-[#677184] px-4 text-sm font-semibold transition-colors hover:border-wine hover:bg-wine"
              >
                Tonton di YouTube <Icon />
              </a>
            </div>
          )}
          {active.id === "01" && (
            <aside className="mt-6 border border-[#677184] p-4">
              <p className={`${eyebrow} text-[#f4bac4]`}>Proposal riset · Metodologi EDR</p>
              <h3 className="mt-2 text-lg font-bold">Gamified Microlearning pada Moodle LMS</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#c0c5d1]">
                Usulan riset untuk merancang dan mengevaluasi microlearning dengan elemen gim di
                Moodle melalui analisis kebutuhan, pengembangan prototipe, dan evaluasi formatif.
                Ini proposal metodologi, bukan hasil penelitian.
              </p>
            </aside>
          )}
        </div>
      </dialog>
    </div>
  );
}
