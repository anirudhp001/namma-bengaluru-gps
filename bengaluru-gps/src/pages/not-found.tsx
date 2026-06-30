import { Link } from 'wouter';
import { Home, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-6 bg-transparent">
      <div className="p-4 rounded-full bg-emerald-500/10 border border-primary/20 text-primary mb-6 animate-bounce">
        <Compass className="w-12 h-12" />
      </div>
      <h1 className="text-4xl font-bold text-white mb-2 tracking-wider">404 - LOST IN TRANSIT</h1>
      <p className="text-muted-foreground text-sm max-w-sm mb-6">
        The coordinates you entered don't map to any known Bangalore locality. Let's redirect you back to base.
      </p>
      <Link href="/">
        <a className="flex items-center gap-2 px-5 py-3 rounded-lg bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(0,255,136,0.2)]">
          <Home className="w-4 h-4" />
          Back to Navigator
        </a>
      </Link>
    </div>
  );
}
