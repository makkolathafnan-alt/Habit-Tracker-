import { useState, useEffect } from 'react';
import GlassCard from '../components/ui/GlassCard';
import { habitEngine } from '../lib/HabitEngine';
import { Flame, Plus, Check, Target, CalendarDays, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const [habits, setHabits] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState('daily');
  const [newTarget, setNewTarget] = useState(3);
  const [newDays, setNewDays] = useState([1, 3, 5]);

  const fetchHabits = async () => {
    const data = await habitEngine.getHabits();
    setHabits(data);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    
    await habitEngine.addHabit({ 
      title: newTitle,
      type: newType,
      target: newType === 'weekly_count' ? newTarget : 1,
      days: newType === 'specific_days' ? newDays : []
    });
    
    await fetchHabits();
    setNewTitle('');
    setShowAdd(false);
  };

  const handleComplete = async (id, currentCompletions) => {
    const today = new Date().toISOString().split('T')[0];
    const isCompleted = currentCompletions.includes(today);

    if (!isCompleted) {
      setHabits(habits.map(h => h.id === id ? { ...h, justCompleted: true } : h));
      await habitEngine.completeHabit(id, currentCompletions, today);
      await fetchHabits();
    } else {
      await habitEngine.uncompleteHabit(id, currentCompletions, today);
      await fetchHabits();
    }
  };

  const today = new Date().toISOString().split('T')[0];
  const currentDate = new Date();
  const todayDayNum = currentDate.getDay() || 7;
  
  const currentWeek = [];
  const dayOfWeek = currentDate.getDay() || 7;
  for (let i = 1; i <= 7; i++) {
    const d = new Date(currentDate);
    d.setDate(currentDate.getDate() - dayOfWeek + i);
    currentWeek.push({
      date: d.toISOString().split('T')[0],
      dayName: d.toLocaleDateString('en-US', { weekday: 'narrow' }),
      dayNum: d.getDate(),
      isToday: i === dayOfWeek
    });
  }

  const toggleDay = (dayNum) => {
    if (newDays.includes(dayNum)) {
      setNewDays(newDays.filter(d => d !== dayNum));
    } else {
      setNewDays([...newDays, dayNum].sort());
    }
  };

  if (isLoading) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="w-8 h-8 animate-spin text-neon-green" /></div>;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 w-full max-w-4xl mx-auto">
      <header className="flex justify-between items-end mb-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">Today</h1>
          <p className="text-gray-400 text-sm mt-2 font-medium tracking-wide uppercase">Keep the fire burning</p>
        </div>
        <button 
          onClick={() => setShowAdd(!showAdd)}
          className="w-14 h-14 rounded-full bg-glass border border-glassborder flex items-center justify-center text-neon-green hover:shadow-[0_0_20px_rgba(0,255,163,0.4)] transition-all active:scale-95"
        >
          <Plus className={cn("w-7 h-7 transition-transform", showAdd ? "rotate-45" : "rotate-0")} />
        </button>
      </header>
      
      <GlassCard className="py-4 px-2 mb-6 border-glassborder flex justify-between">
        {currentWeek.map(day => (
           <div key={day.date} className={cn(
             "flex flex-col items-center justify-center w-10 h-14 rounded-xl transition-all",
             day.isToday ? "bg-neon-green/20 border border-neon-green/50 text-neon-green shadow-[0_0_10px_rgba(0,255,163,0.3)]" : "text-gray-500"
           )}>
             <span className="text-[10px] font-bold uppercase">{day.dayName}</span>
             <span className={cn("text-lg font-black mt-0.5", day.isToday ? "text-neon-green" : "text-white")}>{day.dayNum}</span>
           </div>
        ))}
      </GlassCard>

      {showAdd && (
        <GlassCard className="border-neon-green/40 shadow-[0_0_25px_rgba(0,255,163,0.15)] flex flex-col gap-4">
          <input 
            autoFocus
            type="text" 
            placeholder="What do you want to build?"
            className="w-full bg-transparent border-b border-glassborder focus:border-neon-green outline-none py-2 text-white placeholder:text-gray-600 transition-colors text-lg"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          
          <div className="flex gap-2">
            <button type="button" onClick={() => setNewType('daily')} className={cn("flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors border", newType === 'daily' ? "bg-neon-green/20 border-neon-green text-neon-green" : "bg-black/50 border-glassborder text-gray-500")}>Daily</button>
            <button type="button" onClick={() => setNewType('weekly_count')} className={cn("flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors border", newType === 'weekly_count' ? "bg-neon-blue/20 border-neon-blue text-neon-blue" : "bg-black/50 border-glassborder text-gray-500")}>X Times</button>
            <button type="button" onClick={() => setNewType('specific_days')} className={cn("flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors border", newType === 'specific_days' ? "bg-neon-pink/20 border-neon-pink text-neon-pink" : "bg-black/50 border-glassborder text-gray-500")}>Specific Days</button>
          </div>

          {newType === 'weekly_count' && (
            <div className="flex items-center justify-between bg-black/30 p-3 rounded-lg border border-glassborder">
               <span className="text-sm font-medium">Times per week</span>
               <div className="flex items-center gap-4">
                 <button type="button" onClick={() => setNewTarget(Math.max(1, newTarget - 1))} className="w-8 h-8 rounded-full border border-glassborder flex items-center justify-center hover:bg-glass">-</button>
                 <span className="font-bold text-lg">{newTarget}</span>
                 <button type="button" onClick={() => setNewTarget(Math.min(7, newTarget + 1))} className="w-8 h-8 rounded-full border border-glassborder flex items-center justify-center hover:bg-glass">+</button>
               </div>
            </div>
          )}

          {newType === 'specific_days' && (
            <div className="flex justify-between">
              {['M','T','W','T','F','S','S'].map((day, i) => {
                const dayNum = i + 1;
                return (
                  <button 
                    type="button"
                    key={i} 
                    onClick={() => toggleDay(dayNum)}
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-colors",
                      newDays.includes(dayNum) ? "bg-neon-pink text-black shadow-[0_0_10px_rgba(255,51,102,0.5)]" : "border border-glassborder text-gray-500 hover:bg-glass"
                    )}
                  >{day}</button>
                )
              })}
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button type="button" onClick={handleAdd} className="text-neon-green font-bold uppercase tracking-wider text-sm flex items-center bg-neon-green/10 px-6 py-2 rounded-full hover:bg-neon-green/20 transition-colors">Create Habit</button>
          </div>
        </GlassCard>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {habits.length === 0 && !showAdd && (
          <div className="text-center py-20 opacity-50 md:col-span-2">
            <p className="text-gray-400 font-medium">No habits yet.</p>
            <p className="text-gray-500 text-sm mt-2">Tap the + to start your journey.</p>
          </div>
        )}
        
        {habits.map(habit => {
          const completions = habit.completions || [];
          const isCompleted = completions.includes(today);
          let requiresActionToday = true;

          if (habit.type === 'specific_days' && !(habit.days || []).includes(todayDayNum)) {
             requiresActionToday = false;
          }
          if (habit.type === 'weekly_count' && habit.weeklyProgress >= habit.target && !isCompleted) {
             requiresActionToday = false;
          }

          return (
            <GlassCard 
              key={habit.id} 
              className={cn(
                "transition-all duration-300 relative overflow-hidden group py-6",
                isCompleted ? "border-neon-green/30 bg-neon-green/5" : "",
                habit.justCompleted ? "animate-neon-pulse" : "",
                !requiresActionToday && !isCompleted ? "opacity-50" : ""
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1 cursor-pointer" onClick={() => handleComplete(habit.id, completions)}>
                  <h3 className={cn("text-xl font-bold transition-colors", isCompleted ? "text-neon-green" : "text-white")}>
                    {habit.title}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-2 text-sm font-medium">
                    {habit.type === 'daily' && (
                      <>
                        <Flame className={cn("w-4 h-4", habit.streak > 0 ? "text-neon-pink drop-shadow-[0_0_8px_rgba(255,51,102,0.8)]" : "text-gray-500")} />
                        <span className="text-gray-400">{habit.streak} day streak</span>
                      </>
                    )}
                    {habit.type === 'weekly_count' && (
                      <>
                        <Target className={cn("w-4 h-4", habit.weeklyProgress >= habit.target ? "text-neon-blue drop-shadow-[0_0_8px_rgba(0,184,255,0.8)]" : "text-gray-500")} />
                        <span className="text-gray-400">{habit.weeklyProgress} / {habit.target} this week</span>
                      </>
                    )}
                    {habit.type === 'specific_days' && (
                      <>
                        <CalendarDays className={cn("w-4 h-4", isCompleted ? "text-neon-pink drop-shadow-[0_0_8px_rgba(255,51,102,0.8)]" : "text-gray-500")} />
                        <span className="text-gray-400">{requiresActionToday ? "Due today" : "Rest day"}</span>
                      </>
                    )}
                  </div>
                </div>
                
                <button 
                  onClick={() => requiresActionToday || isCompleted ? handleComplete(habit.id, completions) : null}
                  className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all duration-500",
                    isCompleted 
                      ? "bg-neon-green border-neon-green text-black shadow-[0_0_20px_rgba(0,255,163,0.6)] scale-105" 
                      : (requiresActionToday ? "border-glassborder text-gray-600 hover:border-gray-400" : "border-glassborder/50 text-gray-700 cursor-not-allowed")
                  )}
                >
                  <Check className={cn("w-8 h-8 transition-opacity duration-300", isCompleted ? "opacity-100" : "opacity-0")} />
                </button>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
