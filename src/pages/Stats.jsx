import { useState, useEffect } from 'react';
import GlassCard from '../components/ui/GlassCard';
import { habitEngine } from '../lib/HabitEngine';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Loader2 } from 'lucide-react';

export default function Stats() {
  const [habits, setHabits] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const fetchHabits = async () => {
      const data = await habitEngine.getHabits();
      setHabits(data);
      setIsLoading(false);
    };
    fetchHabits();
  }, []);

  if (isLoading) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="w-8 h-8 animate-spin text-neon-blue" /></div>;
  }

  const today = new Date().toISOString().split('T')[0];
  const completedToday = habits.filter(h => (h.completions || []).includes(today)).length;
  const activeHabits = habits.length;
  
  const pieData = [
    { name: 'Completed', value: completedToday },
    { name: 'Remaining', value: Math.max(0, activeHabits - completedToday) }
  ];
  
  const COLORS = ['#00FFA3', '#1f2937'];

  const barData = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dStr = d.toISOString().split('T')[0];
    const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
    const count = habits.filter(h => (h.completions || []).includes(dStr)).length;
    barData.push({ name: dayName, completed: count });
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 w-full max-w-4xl mx-auto">
      <header className="mb-4">
        <h1 className="text-4xl font-extrabold tracking-tight text-neon-blue drop-shadow-[0_0_10px_rgba(0,184,255,0.3)]">Analytics</h1>
        <p className="text-gray-400 text-sm mt-2 font-medium tracking-wide uppercase">Your consistency visualized</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard className="border-neon-blue/20 flex flex-col items-center py-8">
          <h2 className="text-lg font-bold mb-6">Today's Progress</h2>
          <div className="w-48 h-48 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
               <span className="text-3xl font-black text-neon-green">{completedToday}</span>
               <span className="text-xs text-gray-500">/ {activeHabits}</span>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="border-neon-blue/20 flex flex-col py-8">
           <h2 className="text-lg font-bold mb-6 text-center">Last 7 Days</h2>
           <div className="w-full h-48">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={barData}>
                 <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                 <Tooltip 
                   cursor={{fill: 'rgba(255,255,255,0.05)'}} 
                   contentStyle={{ backgroundColor: '#000', borderColor: '#333', borderRadius: '8px' }}
                 />
                 <Bar dataKey="completed" fill="#00B8FF" radius={[4, 4, 0, 0]} />
               </BarChart>
             </ResponsiveContainer>
           </div>
        </GlassCard>
      </div>
    </div>
  );
}
