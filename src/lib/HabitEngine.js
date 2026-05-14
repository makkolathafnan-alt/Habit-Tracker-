import { supabase } from './supabaseClient';

export class HabitEngine {
  
  async getHabits() {
    const { data: habits, error } = await supabase
      .from('habits')
      .select('*')
      .order('created_at', { ascending: true });
      
    if (error) {
      console.error('Error fetching habits:', error);
      return [];
    }

    habits.forEach(h => {
      h.streak = this.calculateStreak(h);
      h.weeklyProgress = this.calculateWeeklyProgress(h);
    });
    
    return habits;
  }

  async addHabit(habitData) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data, error } = await supabase
      .from('habits')
      .insert({
        user_id: user.id,
        title: habitData.title,
        type: habitData.type || 'daily',
        target: habitData.target || 1,
        days: habitData.days || [],
        completions: [],
        active: true
      })
      .select()
      .single();

    if (error) {
      console.error('Error adding habit:', error);
      return null;
    }
    return data;
  }

  async completeHabit(id, currentCompletions, dateStr = new Date().toISOString().split('T')[0]) {
    if (currentCompletions.includes(dateStr)) return null;

    const newCompletions = [...currentCompletions, dateStr];
    
    const { data, error } = await supabase
      .from('habits')
      .update({ completions: newCompletions })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error completing habit:', error);
      return null;
    }
    return data;
  }

  async uncompleteHabit(id, currentCompletions, dateStr = new Date().toISOString().split('T')[0]) {
    const newCompletions = currentCompletions.filter(d => d !== dateStr);
    
    const { data, error } = await supabase
      .from('habits')
      .update({ completions: newCompletions })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error uncompleting habit:', error);
      return null;
    }
    return data;
  }

  calculateWeeklyProgress(habit) {
    const today = new Date();
    const dayOfWeek = today.getDay() || 7; 
    let count = 0;
    
    for (let i = 0; i < dayOfWeek; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dStr = d.toISOString().split('T')[0];
      if ((habit.completions || []).includes(dStr)) {
        count++;
      }
    }
    return count;
  }

  calculateStreak(habit) {
    if (!habit.completions || habit.completions.length === 0) return 0;
    if (habit.type !== 'daily') return 0; 

    let currentStreak = 0;
    let today = new Date();
    today.setHours(0,0,0,0);
    
    let todayStr = today.toISOString().split('T')[0];
    let yesterdayStr = new Date(today.getTime() - 86400000).toISOString().split('T')[0];
    
    if (habit.completions.includes(todayStr) || habit.completions.includes(yesterdayStr)) {
       let d = new Date(habit.completions.includes(todayStr) ? today : new Date(today.getTime() - 86400000));
       while (true) {
         let dStr = d.toISOString().split('T')[0];
         if (habit.completions.includes(dStr)) {
           currentStreak++;
           d.setDate(d.getDate() - 1);
         } else {
           break;
         }
       }
    }
    return currentStreak;
  }
}

export const habitEngine = new HabitEngine();
