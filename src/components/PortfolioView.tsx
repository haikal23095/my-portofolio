import { motion } from "motion/react";
import {
  ArrowLeft,
  ExternalLink,
  Linkedin,
  Mail,
  MessageCircle,
  Instagram,
  Star,
  ChevronRight,
} from "lucide-react";
import { projects, testimonials, certifications } from "../data/portfolioData";

interface PortfolioViewProps {
  onBackHome: () => void;
  onSelectProject: (slug: string) => void;
}

export function PortfolioView({
  onBackHome,
  onSelectProject,
}: PortfolioViewProps) {
  return (
    <div className="min-h-screen selection:bg-accent/30 selection:text-accent">
      {/* Background Decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8 md:py-12">
        {/* Top Navigation */}
        <header className="flex flex-wrap items-center justify-between gap-4 mb-12 pt-2">
          <div>
            <button
              onClick={onBackHome}
              className="text-left group cursor-pointer"
            >
              <span className="text-lg font-bold tracking-tight">
                <span className="text-accent">Muhammad Haikal</span> Firmansyah
              </span>
              <span className="block text-[11px] tracking-[0.25em] uppercase text-white/50">
                PORTFOLIO
              </span>
            </button>
          </div>
          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-xs font-semibold tracking-wider uppercase text-white/80 hover:text-accent hover:border-accent/40 transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
            Kembali ke Beranda
          </button>
        </header>

        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
                Halo.
              </h1>
              <p className="text-lg md:text-xl text-white/85 leading-relaxed mb-4">
                Saya Muhammad Haikal Firmansyah, mahasiswa Teknik Informatika di
                Universitas Trunojoyo Madura.
              </p>
              <p className="text-white/60 leading-relaxed mb-8">
                Saya sangat menghargai{" "}
                <span className="text-accent font-medium">Kolaborasi</span> dan{" "}
                <span className="text-accent font-medium">Empati</span> dalam
                membangun proyek. Tanpa keduanya, tujuan tidak akan tercapai
                dengan hasil yang nyata. Lihat ringkasan proyek saya di bawah
                ini.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="mailto:firmansyahhaikal86@gmail.com"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-black font-bold text-sm hover:bg-white transition-colors"
                >
                  <Mail size={16} />
                  Hubungi Saya
                </a>

                <div className="flex items-center gap-3">
                  <a
                    href="https://wa.me/6285648475948"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="p-3 glass-card rounded-full text-white/80 hover:text-accent transition-colors"
                  >
                    <MessageCircle size={18} />
                  </a>
                  <a
                    href="http://linkedin.com/in/muhammad-haikal-firmansyah"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="p-3 glass-card rounded-full text-white/80 hover:text-accent transition-colors"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    href="https://www.instagram.com/firman.haikalspear/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="p-3 glass-card rounded-full text-white/80 hover:text-accent transition-colors"
                  >
                    <Instagram size={18} />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-3xl overflow-hidden glass-card p-2">
                <img
                  src="/img/my-foto.png"
                  alt="Muhammad Haikal Firmansyah"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
              <div className="glass-card rounded-2xl px-6 py-4 mt-4 text-center w-full max-w-xs">
                <h2 className="font-semibold text-white">
                  Muhammad Haikal Firmansyah
                </h2>
                <p className="text-white/60 text-sm">
                  Informatics Engineering Student
                </p>
                <p className="text-white/40 text-xs mt-0.5">
                  Trunojoyo University Madura
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Projects Section */}
        <section className="mb-20">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Proyek yang Sudah Selesai
            </h2>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, idx) => (
              <motion.button
                key={project.slug}
                type="button"
                onClick={() => onSelectProject(project.slug)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04 }}
                className="text-left glass-card rounded-2xl overflow-hidden glow-hover transition-all duration-300 group flex flex-col cursor-pointer"
              >
                <div className="aspect-video w-full overflow-hidden bg-black/40">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-accent text-xs font-semibold uppercase tracking-wider">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1 mb-2 group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-white/65 text-sm leading-relaxed line-clamp-3">
                      {project.shortDescription}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-white/70 group-hover:text-accent">
                    <span>Lihat Detail Proyek</span>
                    <ChevronRight size={15} />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="mb-20">
          <span className="text-accent text-xs font-bold uppercase tracking-[0.2em] block mb-2">
            Testimonials
          </span>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Apa Kata Klien
            </h2>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="glass-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        className={
                          i < t.rating
                            ? "text-accent fill-accent"
                            : "text-white/25"
                        }
                      />
                    ))}
                  </div>
                  <p className="text-white/75 text-sm italic leading-relaxed mb-6">
                    "{t.quote}"
                  </p>
                </div>
                <div className="flex items-center gap-3 mt-auto">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                    style={{ background: t.gradient }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">
                      {t.name}
                    </h4>
                    <p className="text-xs text-white/50">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications Section */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Sertifikasi
            </h2>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert) => (
              <a
                key={cert.title}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-2xl overflow-hidden glow-hover transition-all duration-300 group flex flex-col"
              >
                <div className="aspect-video w-full overflow-hidden bg-black/40">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-accent text-xs font-semibold uppercase tracking-wider">
                      {cert.issuer}
                    </span>
                    <ExternalLink
                      size={14}
                      className="text-white/40 group-hover:text-accent shrink-0"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-accent transition-colors">
                    {cert.title}
                  </h3>
                  <ul className="space-y-1.5 text-xs text-white/65 list-disc pl-4">
                    {cert.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 border-t border-white/10 text-center text-white/40 text-sm">
          <p>© 2026 Muhammad Haikal Firmansyah</p>
        </footer>
      </div>
    </div>
  );
}
