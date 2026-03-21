import { Link } from 'react-router-dom';
import { ArrowRight, LucideIcon } from 'lucide-react';

interface QuickCardProps {
  title: string;
  desc: string;
  icon: LucideIcon;
  color: string;
  to: string;
}

export function QuickCard({ title, desc, icon: Icon, color, to }: QuickCardProps) {
  return (
    <Link 
      to={to}
      className="flex items-center gap-4 text-left p-5 rounded-2xl bg-white border border-slate-200/60 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 transition-all group"
    >
      <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-text-main font-bold text-lg group-hover:text-primary transition-colors">{title}</h4>
        <div className="flex items-end gap-2">
          <p className="text-text-muted text-sm leading-relaxed flex-1">{desc}</p>
          <span className="shrink-0 flex items-center text-sm font-bold text-primary opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
            立即前往 <ArrowRight className="w-4 h-4 ml-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
