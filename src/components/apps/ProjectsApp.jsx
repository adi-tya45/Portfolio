import { useState, useMemo, useEffect } from 'react';
import { ExternalLink, Github, Search, ArrowLeft } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export default function ProjectsApp({ payload }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(
    payload?.projectId || portfolioData.projects[0]?.id
  );

  useEffect(() => {
    if (payload?.projectId) {
      setSelectedId(payload.projectId);
    }
  }, [payload?.projectId]);

  const categories = useMemo(() => {
    const cats = new Set(portfolioData.projects.map((p) => p.category));
    return ['All', ...Array.from(cats)];
  }, []);

  const filtered = useMemo(() => {
    return portfolioData.projects.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.tagline || '').toLowerCase().includes(q) ||
        (p.stack || []).some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [selectedCategory, query]);

  const activeProject =
    portfolioData.projects.find((p) => p.id === selectedId) || filtered[0] || null;

  return (
    <div className="h-full flex flex-col md:flex-row bg-black/20">
      {/* Left Sidebar: Filter + List */}
      <div className="w-full md:w-72 border-b md:border-b-0 md:border-r border-white/10 flex flex-col shrink-0 max-h-60 md:max-h-full">
        <div className="p-3 border-b border-white/10 space-y-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter projects or tech..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400/50"
            />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto os-scroll pb-0.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-cyan-400/20 text-cyan-300 border border-cyan-400/35'
                    : 'bg-white/5 text-zinc-400 hover:text-zinc-200 border border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto os-scroll p-2 space-y-1.5">
          {filtered.length === 0 ? (
            <p className="text-xs text-zinc-500 text-center py-6">No matching projects.</p>
          ) : (
            filtered.map((proj) => {
              const isSelected = activeProject?.id === proj.id;
              return (
                <button
                  key={proj.id}
                  onClick={() => setSelectedId(proj.id)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white/10 border-cyan-400/40 shadow-sm'
                      : 'bg-white/[0.02] border-transparent hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-zinc-100 truncate">
                      {proj.title}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      {proj.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 line-clamp-2 mt-1">
                    {proj.tagline}
                  </p>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Right Pane: Project Detail */}
      <div className="flex-1 overflow-y-auto os-scroll p-5">
        {activeProject ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-cyan-400/15 text-cyan-300 border border-cyan-400/30">
                  {activeProject.category}
                </span>
                <h2 className="text-xl font-semibold text-white mt-2">
                  {activeProject.title}
                </h2>
                <p className="text-xs text-zinc-400 mt-1">{activeProject.tagline}</p>
              </div>

              <div className="flex items-center gap-2">
                {activeProject.github && (
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-zinc-200 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    Code
                  </a>
                )}
                {activeProject.demo && (
                  <a
                    href={activeProject.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-400/20 hover:bg-cyan-400/30 border border-cyan-400/40 text-xs text-cyan-200 font-medium transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>

            <p className="text-sm text-zinc-300 leading-relaxed">
              {activeProject.description}
            </p>

            {activeProject.highlights?.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                  Highlights
                </h3>
                <ul className="space-y-2">
                  {activeProject.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {(activeProject.stack || []).map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 font-mono text-[11px] text-zinc-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-zinc-500 text-xs gap-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Select a project to inspect details</span>
          </div>
        )}
      </div>
    </div>
  );
}
