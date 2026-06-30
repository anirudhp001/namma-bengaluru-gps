import { Link, useLocation } from 'wouter';
import { Map, History, Info, Compass } from 'lucide-react';

export function Sidebar() {
  const [location] = useLocation();

  const menuItems = [
    { href: '/', label: 'GPS Navigator', icon: Map },
    { href: '/popular', label: 'Dashboard & History', icon: History },
    { href: '/about', label: 'Algorithm Guide', icon: Info },
  ];

  return (
    <aside className="w-64 h-full glass-panel border-r border-emerald-500/10 flex flex-col justify-between p-6 z-20">
      <div className="flex flex-col gap-8">
        {/* Brand/Logo */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-primary border border-primary/20">
            <Compass className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight tracking-wider text-white">BENGALURU GPS</h1>
            <span className="text-[10px] text-primary uppercase font-semibold tracking-widest">Dijkstra Core v2</span>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <a
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? 'bg-primary/10 border-primary/30 text-primary shadow-[0_0_15px_rgba(0,255,136,0.1)]'
                      : 'border-transparent text-muted-foreground hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                  {item.label}
                </a>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer / User Profile Area */}
      <div className="flex flex-col gap-4 border-t border-emerald-500/10 pt-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-emerald-500/10 border border-primary/20 flex items-center justify-center text-primary font-bold">
            U
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-bold text-white truncate">Guest User</span>
            <span className="text-[10px] text-muted-foreground truncate">Navigate Bangalore</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
