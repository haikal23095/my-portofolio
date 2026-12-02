import { motion } from "motion/react";
import { ArrowLeft, Github } from "lucide-react";
import { Project } from "../data/portfolioData";

interface ProjectDetailViewProps {
  project: Project;
  onBackToPortfolio: () => void;
}

export function ProjectDetailView({
  project,
  onBackToPortfolio,
}: ProjectDetailViewProps) {
  return (
    <div className="min-h-screen selection:bg-accent/30 selection:text-accent">
      {/* Background Decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8 md:py-12">
        {/* Top Navigation */}
        <header className="flex items-center justify-between mb-10 pt-2">
          <button
            onClick={onBackToPortfolio}
            className="text-left cursor-pointer"
          >
            <span className="text-lg font-bold tracking-tight">
              <span className="text-accent">Muhammad Haikal</span> Firmansyah
            </span>
            <span className="block text-[11px] tracking-[0.25em] uppercase text-white/50">
              PORTFOLIO
            </span>
          </button>
        </header>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <button
            onClick={onBackToPortfolio}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium text-white/90 hover:text-accent hover:border-accent/40 transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
            Kembali ke Portfolio
          </button>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium text-white/90 hover:text-accent hover:border-accent/40 transition-colors"
            >
              <Github size={16} />
              Lihat di GitHub
            </a>
          )}
        </div>

        {/* Title & Cover Image */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold text-accent mb-8">
            {project.detailTitle}
          </h1>

          <div className="rounded-2xl overflow-hidden glass-card mb-10">
            <img
              src={project.coverImage}
              alt={project.detailTitle}
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Info & Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
            <div className="lg:col-span-4 space-y-5">
              <h2 className="text-lg font-bold text-white border-b border-white/15 pb-2 inline-block">
                Detail
              </h2>

              <div>
                <p className="text-xs uppercase tracking-wider text-white/45 mb-1">
                  TUGAS
                </p>
                <p className="text-sm font-medium text-white">{project.task}</p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-white/45 mb-1">
                  Aliran Layanan
                </p>
                <p className="text-sm font-medium text-white">
                  {project.serviceStream}
                </p>
              </div>

              {project.duration && (
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/45 mb-1">
                    Durasi
                  </p>
                  <p className="text-sm font-medium text-white">
                    {project.duration}
                  </p>
                </div>
              )}

              {project.framework && (
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/45 mb-1">
                    Kerangka Kerja
                  </p>
                  <p className="text-sm font-medium text-white">
                    {project.framework}
                  </p>
                </div>
              )}

              <div>
                <p className="text-xs uppercase tracking-wider text-white/45 mb-2">
                  Teknologi
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/15 text-white/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <h2 className="text-lg font-bold text-white border-b border-white/15 pb-2 inline-block mb-4">
                Gambaran Umum
              </h2>

              <div className="space-y-4 text-white/80 leading-relaxed mb-8">
                {project.overview.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <h3 className="text-lg font-bold text-white mb-3">Fitur Utama</h3>
              <ul className="space-y-2.5">
                {project.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-white/80 text-sm leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                    <span>
                      {feature.title && (
                        <strong className="text-white">
                          {feature.title}:{" "}
                        </strong>
                      )}
                      {feature.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Gallery */}
          {project.gallery.length > 0 && (
            <div className="mb-12">
              <h2 className="text-xl font-bold text-white mb-6">
                Galeri Tampilan Website
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.gallery.map((item, idx) => (
                  <div
                    key={idx}
                    className="glass-card rounded-2xl p-3 overflow-hidden"
                  >
                    <img
                      src={item.image}
                      alt={item.caption}
                      className="w-full h-auto rounded-xl object-cover"
                    />
                    <p className="text-center text-white/75 text-xs mt-3 mb-1">
                      {item.caption}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Back Link */}
          <div className="text-center pt-4 pb-8">
            <button
              onClick={onBackToPortfolio}
              className="text-accent font-semibold hover:underline cursor-pointer"
            >
              Kembali ke Semua Proyek
            </button>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="pt-8 border-t border-white/10 text-center text-white/40 text-sm">
          <p>© 2026 Muhammad Haikal Firmansyah</p>
        </footer>
      </div>
    </div>
  );
}
