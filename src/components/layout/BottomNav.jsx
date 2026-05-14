import { NavLink } from 'react-router-dom';
import { Home, PieChart, Settings } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function BottomNav() {
  const navItems = [
    { to: '/', icon: Home, label: 'Habits' },
    { to: '/stats', icon: PieChart, label: 'Stats' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass-panel rounded-b-none rounded-t-[2.5rem] pb-safe pt-2 px-6 border-b-0 border-x-0 z-50 md:relative md:w-24 md:h-screen md:rounded-none md:border-r md:border-glassborder md:flex md:flex-col md:pt-10 md:px-0">
      <ul className="flex justify-between items-center max-w-md mx-auto pb-6 pt-3 px-4 md:hidden">
        {navItems.map((item) => (
          <li key={item.to} className="flex-1">
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center justify-center w-full transition-all duration-300",
                  isActive ? "text-neon-green drop-shadow-[0_0_12px_rgba(0,255,163,0.8)]" : "text-gray-500 hover:text-gray-300"
                )
              }
            >
              <item.icon className="w-6 h-6 mb-1.5" />
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase">{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="hidden md:flex flex-col items-center w-full h-full">
        <div className="w-10 h-10 bg-black rounded-xl mb-12 flex items-center justify-center border border-glassborder shadow-[0_0_15px_rgba(0,255,163,0.3)]">
          <span className="text-neon-green font-black text-xl tracking-tighter">H</span>
        </div>
        <ul className="flex flex-col gap-10 w-full items-center flex-1">
          {navItems.map((item) => (
            <li key={item.to} className="w-full">
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "flex flex-col items-center justify-center w-full transition-all duration-300 border-r-2 border-transparent",
                    isActive ? "text-neon-green border-neon-green drop-shadow-[0_0_12px_rgba(0,255,163,0.8)]" : "text-gray-500 hover:text-gray-300"
                  )
                }
              >
                <item.icon className="w-7 h-7 mb-2" />
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
