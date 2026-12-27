import { MapPin, Sparkles, Terminal, GraduationCap, Award } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useWindows } from '../../context/WindowContext';

const SKILL_GROUPS = [
  { key: 'core', label: 'Core & Full-Stack' },
  { key: 'dataAndAI', label: 'Data & AI' },
  { key: 'toolsAndPlatforms', label: 'Tools & Platforms' },
];

export default function AboutApp() {
  const { openApp } = useWindows();
  const { profile, skills, achievements = [] } = portfolioData;

  const initials = profile.name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="h-full overflow-y-auto os-scroll p-6 space-y-6 bg-black/15">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-5 border-b border-white/10">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400/25 to-emerald-400/20 border border-cyan-400/40 flex items-center justify-center text-xl font-bold text-cyan-200 shrink-0 shadow-[0_0_25px_rgba(34,211,238,0.18)]">
          {initials}
        </div>
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-semibold text-white">{profile.name}</h1>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-mono bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">
              <Sparkles className="w-3 h-3" />
              Open to Collabs
            </span>
          </div>
          <p className="text-sm text-cyan-300 font-medium">{profile.role}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {profile.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" />
              {profile.education}
            </span>
          </div>
        </div>
      </div>

      {/* Bio */}
      <div className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          About
        </h2>
        {profile.bio.map((paragraph, idx) => (
          <p key={idx} className="text-sm text-zinc-300 leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>

      {/* Categorized Tech Stack */}
      <div className="space-y-4">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Tech Stack
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {SKILL_GROUPS.map((group) => {
            const items = skills[group.key] || [];
            return (
              <div
                key={group.key}
                className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5"
              >
                <h3 className="text-xs font-semibold text-zinc-200">{group.label}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[11px] text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievements */}
      {achievements.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            <Award className="w-3.5 h-3.5 text-amber-300" />
            <span>Achievements & Certifications</span>
          </div>
          <ul className="space-y-1.5">
            {achievements.map((item, idx) => (
              <li key={idx} className="text-xs text-zinc-300 flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Footer CTA */}
      <div className="pt-2 flex flex-wrap gap-2.5">
        <button
          onClick={() => openApp('projects')}
          className="px-3.5 py-2 rounded-xl bg-cyan-400/20 hover:bg-cyan-400/30 border border-cyan-400/40 text-xs font-medium text-cyan-200 transition-colors cursor-pointer"
        >
          Explore Projects
        </button>
        <button
          onClick={() => openApp('terminal')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-zinc-200 transition-colors cursor-pointer"
        >
          <Terminal className="w-3.5 h-3.5 text-emerald-400" />
          Open Terminal
        </button>
      </div>
    </div>
  );
}
