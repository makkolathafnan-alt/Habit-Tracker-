import { useState } from 'react';
import GlassCard from '../components/ui/GlassCard';
import { Mail, Smartphone } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Settings() {
  const [pushEnabled, setPushEnabled] = useState(false);
  const [emailEnabled, setEmailEnabled] = useState(false);

  const togglePush = async () => {
    if (!pushEnabled) {
      if ('Notification' in window) {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          setPushEnabled(true);
        }
      }
    } else {
      setPushEnabled(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10 w-full max-w-2xl mx-auto">
      <header className="mb-4">
        <h1 className="text-4xl font-extrabold tracking-tight">Settings</h1>
      </header>

      <section>
        <h2 className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-4 px-2">Notification Center</h2>
        <div className="space-y-3">
          <GlassCard className="flex items-center justify-between p-4 py-5">
            <div className="flex items-center gap-4">
              <div className={cn("p-3 rounded-full transition-colors", pushEnabled ? "bg-neon-blue/20 text-neon-blue" : "bg-glass border border-glassborder text-gray-400")}>
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold">Push Notifications</h3>
                <p className="text-xs text-gray-400">Browser & Mobile alerts</p>
              </div>
            </div>
            <button 
              onClick={togglePush}
              className={cn(
                "w-12 h-6 rounded-full transition-colors relative",
                pushEnabled ? "bg-neon-blue shadow-[0_0_10px_rgba(0,184,255,0.5)]" : "bg-gray-700"
              )}
            >
              <div className={cn(
                "w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform",
                pushEnabled ? "translate-x-6" : "translate-x-0.5"
              )} />
            </button>
          </GlassCard>

          <GlassCard className="flex items-center justify-between p-4 py-5">
            <div className="flex items-center gap-4">
              <div className={cn("p-3 rounded-full transition-colors", emailEnabled ? "bg-neon-blue/20 text-neon-blue" : "bg-glass border border-glassborder text-gray-400")}>
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold">Email Reminders</h3>
                <p className="text-xs text-gray-400">Via Resend (Placeholder)</p>
              </div>
            </div>
            <button 
              onClick={() => setEmailEnabled(!emailEnabled)}
              className={cn(
                "w-12 h-6 rounded-full transition-colors relative",
                emailEnabled ? "bg-neon-blue shadow-[0_0_10px_rgba(0,184,255,0.5)]" : "bg-gray-700"
              )}
            >
              <div className={cn(
                "w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform",
                emailEnabled ? "translate-x-6" : "translate-x-0.5"
              )} />
            </button>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
