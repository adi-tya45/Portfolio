import { Download, GraduationCap, Award, FolderGit2 } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export default function ResumeApp() {
  const { profile, skills, projects, achievements = [] } = portfolioData;
  const allSkills = [
    ...(skills.core || []),
    ...(skills.dataAndAI || []),
    ...(skills.toolsAndPlatforms || []),
  ];

  const handleDownload = () => {
    const content = [
      `${profile.name} — ${profile.role}`,
      `${profile.location} · ${profile.links?.email || ''}`,
      `Education: ${profile.education}`,
      '',
      'SKILLS',
      `  Core:  ${(skills.core || []).join(', ')}`,
      `  Data:  ${(skills.dataAndAI || []).join(', ')}`,
      `  Tools: ${(skills.toolsAndPlatforms || []).join(', ')}`,
      '',
      'PROJECTS',
      ...projects.map((p) => `  • ${p.title} (${p.category}): ${p.tagline}`),
      '',
      'ACHIEVEMENTS',
      ...achievements.map((a) => `  • ${a}`),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profile.name.replace(/\s+/g, '_')}_Resume.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-full flex flex-col bg-black/20">
      {/* Toolbar */}
      <div className="px-5 py-3 border-b border-white/10 flex items-center justify-between bg-white/[0.02] shrink-0">
        <span className="text-xs font-mono text-zinc-400">Curriculum Vitae</span>
        <button
          onClick={handleDownload}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-400/20 hover:bg-cyan-400/30 border border-cyan-400/40 text-xs font-medium text-cyan-200 transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          Download CV
        </button>
      </div>

      {/* Document body */}
      <div className="flex-1 overflow-y-auto os-scroll p-6 space-y-6">
        <div className="border-b border-white/10 pb-4">
          <h1 className="text-xl font-semibold text-white">{profile.name}</h1>
          <p className="text-sm text-cyan-300 mt-0.5">{profile.role}</p>
          <p className="text-xs font-mono text-zinc-400 mt-1">
            {profile.location} · {profile.links?.email}
          </p>
        </div>

        {/* Education */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
            <span>Education</span>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
            <p className="text-sm font-medium text-zinc-100">{profile.education}</p>
            <p className="text-xs text-zinc-400 mt-1">{profile.status}</p>
          </div>
        </div>

        {/* Selected Projects */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            <FolderGit2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Key Projects</span>
          </div>
          <div className="space-y-2.5">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-zinc-100">{proj.title}</span>
                  <span className="text-[11px] font-mono text-cyan-300">
                    {proj.category}
                  </span>
                </div>
                <p className="text-xs text-zinc-300">{proj.tagline}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        {achievements.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span>Achievements & Certifications</span>
            </div>
            <ul className="space-y-1.5">
              {achievements.map((item, idx) => (
                <li key={idx} className="text-xs text-zinc-300 flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-zinc-500 mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Skills compact */}
        <div className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Technical Skills
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {allSkills.map((skill) => (
              <span
                key={skill}
                className="px-2 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[11px] text-zinc-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
