import { useState } from 'react';
import { Copy, Check, Mail, ExternalLink } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export default function ContactApp() {
  const [copied, setCopied] = useState(false);
  const { profile } = portfolioData;
  const links = profile.links || {};

  const socialCards = [
    { id: 'github', label: 'GitHub', url: links.github, desc: 'Repositories & open-source code' },
    { id: 'linkedin', label: 'LinkedIn', url: links.linkedin, desc: 'Experience & professional profile' },
    { id: 'kaggle', label: 'Kaggle', url: links.kaggle, desc: 'Tabular ML notebooks & competitions' },
    { id: 'leetcode', label: 'LeetCode', url: links.leetcode, desc: 'DSA problem solving in C++' },
  ].filter((item) => Boolean(item.url));

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email || '');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="h-full overflow-y-auto os-scroll p-6 space-y-6 bg-black/15">
      <div>
        <h2 className="text-lg font-semibold text-white">Get in Touch</h2>
        <p className="text-xs text-zinc-400 mt-1">{profile.status}</p>
      </div>

      {/* Email Copy Box */}
      <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-cyan-400/15 border border-cyan-400/30 flex items-center justify-center shrink-0">
            <Mail className="w-4 h-4 text-cyan-300" />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] text-zinc-400">Direct Email</div>
            <div className="text-sm font-mono text-zinc-100 truncate">
              {links.email}
            </div>
          </div>
        </div>

        <button
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-400/20 hover:bg-cyan-400/30 border border-cyan-400/40 text-xs font-medium text-cyan-200 transition-colors shrink-0 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-300" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Copy
            </>
          )}
        </button>
      </div>

      {/* Social Links */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Profiles & Links
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {socialCards.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="group p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-cyan-400/35 transition-all flex items-start justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="text-xs font-semibold text-zinc-100 group-hover:text-cyan-300 transition-colors">
                  {s.label}
                </div>
                <div className="text-[11px] text-zinc-400 mt-1 line-clamp-1">
                  {s.desc}
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-cyan-300 shrink-0 mt-0.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
