import { cn } from '../../lib/utils';

export default function GlassCard({ children, className }) {
  return (
    <div className={cn("glass-panel p-5", className)}>
      {children}
    </div>
  );
}
