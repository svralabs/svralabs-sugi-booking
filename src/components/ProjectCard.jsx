import {Globe as ArrowUpRight} from 'lucide-react';

export default function ProjectCard({ title, description, href }) {
  return (
    <a
      className="group flex items-center justify-between py-2.5 transition-transform hover:translate-x-1"
      href={href}
    >
      <span className="flex items-baseline gap-3">
        <span className="text-sm font-medium text-white">{title}</span>
        <span className="text-xs text-white/50">{description}</span>
      </span>
      <ArrowUpRight className="h-4 w-4 text-white/50 transition-colors group-hover:text-white" />
    </a>
  );
}
