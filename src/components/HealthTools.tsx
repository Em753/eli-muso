import { useState } from 'react';
import { Ruler, Activity, Droplets, ArrowRight, RefreshCcw, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

export function BMICalculator() {
  const [weight, setWeight] = useState<number>(70);
  const [height, setHeight] = useState<number>(170);
  
  const bmi = weight / ((height / 100) ** 2);
  
  const getCategory = (val: number) => {
    if (val < 18.5) return { label: 'Underweight', color: 'text-blue-400' };
    if (val < 25) return { label: 'Normal', color: 'text-teal-400' };
    if (val < 30) return { label: 'Overweight', color: 'text-yellow-500' };
    return { label: 'Obese', color: 'text-red-400' };
  };

  const category = getCategory(bmi);

  return (
    <div className="bg-[#0f1117] rounded-[2rem] p-8 border border-slate-800/60 shadow-xl space-y-8">
      <div className="flex items-center gap-4">
        <div className="p-2.5 bg-teal-500/10 rounded-xl text-teal-400">
          <Activity size={20} />
        </div>
        <h3 className="font-serif font-bold text-white text-xl tracking-tight">BMI Calculator</h3>
      </div>
      
      <div className="space-y-6">
        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 block">
            Weight: <span className="text-white ml-1">{weight} kg</span>
          </label>
          <input 
            type="range" min="30" max="200" step="1" 
            value={weight} onChange={(e) => setWeight(Number(e.target.value))}
            className="w-full h-1.5 bg-[#161922] rounded-lg appearance-none cursor-pointer accent-teal-500"
          />
        </div>
        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 block">
            Height: <span className="text-white ml-1">{height} cm</span>
          </label>
          <input 
            type="range" min="100" max="230" step="1"
            value={height} onChange={(e) => setHeight(Number(e.target.value))}
            className="w-full h-1.5 bg-[#161922] rounded-lg appearance-none cursor-pointer accent-teal-500"
          />
        </div>
      </div>

      <div className="bg-[#161922] rounded-2xl p-6 flex items-center justify-between border border-slate-800/40">
        <div>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Index Score</p>
          <h4 className="text-4xl font-serif text-white">{bmi.toFixed(1)}</h4>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Category</p>
          <h4 className={`text-lg font-bold uppercase tracking-tighter ${category.color}`}>{category.label}</h4>
        </div>
      </div>
    </div>
  );
}

export function HydrationTracker() {
  const [glasses, setGlasses] = useState(0);
  const goal = 8;
  
  return (
    <div className="bg-[#0f1117] rounded-[2rem] p-8 border border-slate-800/60 shadow-xl space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-2.5 bg-blue-500/10 rounded-xl text-blue-400">
            <Droplets size={20} />
          </div>
          <h3 className="font-serif font-bold text-white text-xl tracking-tight">Hydration</h3>
        </div>
        <button onClick={() => setGlasses(0)} className="text-slate-600 hover:text-teal-400 transition-colors p-2 hover:bg-teal-500/5 rounded-xl">
          <RefreshCcw size={16} />
        </button>
      </div>

      <div className="flex justify-between items-end gap-3 h-20 px-2">
        {[...Array(goal)].map((_, i) => (
          <motion.div 
            key={i}
            initial={false}
            animate={{ 
              height: i < glasses ? '100%' : '25%',
              backgroundColor: i < glasses ? '#14b8a6' : '#1e293b'
            }}
            className="flex-1 rounded-t-lg transition-all duration-500 shadow-lg"
          />
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-3xl font-serif text-white">{glasses} <span className="text-slate-600 font-sans text-sm font-medium italic">/ {goal} cups</span></h4>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-2">Daily Quota Status</p>
        </div>
        <button 
          onClick={() => setGlasses(prev => Math.min(goal, prev + 1))}
          disabled={glasses >= goal}
          className="bg-teal-500 text-slate-900 p-4 rounded-2xl hover:bg-teal-400 disabled:opacity-20 disabled:bg-slate-800 shadow-xl shadow-teal-500/10 transition-all active:scale-95"
        >
          <ArrowRight size={24} />
        </button>
      </div>
    </div>
  );
}

export function MacroCalculator() {
  const [goal, setGoal] = useState<'lose' | 'maintain' | 'gain'>('maintain');
  const [activity, setActivity] = useState(1.2); // Sedentary
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(170);
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState<'m' | 'f'>('m');

  // BMR (Mifflin-St Jeor)
  const bmr = gender === 'm' 
    ? (10 * weight) + (6.25 * height) - (5 * age) + 5
    : (10 * weight) + (6.25 * height) - (5 * age) - 161;

  const tdee = bmr * activity;
  
  let calories = tdee;
  if (goal === 'lose') calories -= 500;
  if (goal === 'gain') calories += 500;

  const protein = weight * 2.2; // 1g per lb of bodyweight approx
  const fats = (calories * 0.25) / 9;
  const carbs = (calories - (protein * 4) - (fats * 9)) / 4;

  return (
    <div className="bg-[#0f1117] rounded-[2rem] p-8 border border-slate-800/60 shadow-xl space-y-6">
      <div className="flex items-center gap-4">
        <div className="p-2.5 bg-orange-500/10 rounded-xl text-orange-400">
          <Activity size={20} />
        </div>
        <h3 className="font-serif font-bold text-white text-xl tracking-tight">Macro Core</h3>
      </div>

      <div className="flex gap-2 p-1 bg-[#161922] rounded-xl border border-slate-800/40">
        {[
          { id: 'lose', label: 'Cut' },
          { id: 'maintain', label: 'Maintain' },
          { id: 'gain', label: 'Bulk' }
        ].map((g) => (
          <button 
            key={g.id}
            onClick={() => setGoal(g.id as any)}
            className={`flex-1 py-2 rounded-lg text-[9px] uppercase font-black tracking-widest transition-all ${goal === g.id ? 'bg-orange-500 text-slate-900 shadow-md' : 'text-slate-500 hover:text-slate-300'}`}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-[#161922] rounded-xl p-3 border border-slate-800/40 text-center">
            <p className="text-[10px] font-bold text-orange-400 uppercase tracking-tighter">Protein</p>
            <p className="text-lg font-serif text-white mt-1">{Math.round(protein)}g</p>
          </div>
          <div className="bg-[#161922] rounded-xl p-3 border border-slate-800/40 text-center">
            <p className="text-[10px] font-bold text-teal-400 uppercase tracking-tighter">Carbs</p>
            <p className="text-lg font-serif text-white mt-1">{Math.round(carbs)}g</p>
          </div>
          <div className="bg-[#161922] rounded-xl p-3 border border-slate-800/40 text-center">
            <p className="text-[10px] font-bold text-blue-400 uppercase tracking-tighter">Fats</p>
            <p className="text-lg font-serif text-white mt-1">{Math.round(fats)}g</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500/10 to-transparent rounded-xl p-4 border border-orange-500/10">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Daily Energy Target</span>
            <span className="text-xl font-serif text-white">{Math.round(calories)} <span className="text-xs font-sans text-slate-500 italic">kcal</span></span>
          </div>
        </div>
      </div>

      <select 
        value={activity} 
        onChange={(e) => setActivity(Number(e.target.value))}
        className="w-full bg-[#161922] border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-300 focus:outline-none focus:border-orange-500 transition-all font-bold uppercase tracking-widest"
      >
        <option value={1.2}>Sedentary (Office job)</option>
        <option value={1.375}>Lightly Active</option>
        <option value={1.55}>Moderately Active</option>
        <option value={1.725}>Very Active</option>
        <option value={1.9}>Extra Active (Athlete)</option>
      </select>
    </div>
  );
}

export function SleepTracker() {
  const [duration, setDuration] = useState(7);
  const [quality, setQuality] = useState(3);
  const [insight, setInsight] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const getInsight = async () => {
    setIsLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `I slept for ${duration} hours and my sleep quality was ${quality}/5. Can you provide 3 quick tips for better sleep hygiene? Keep it concise and professional.`,
        config: {
          systemInstruction: "You are a sleep hygiene specialist. Provide concise, evidence-based tips.",
        },
      });
      setInsight(response.text);
    } catch (err) {
      console.error(err);
      setInsight("Unable to generate insights at this time.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#0f1117] rounded-[2rem] p-8 border border-slate-800/60 shadow-xl space-y-6">
      <div className="flex items-center gap-4">
        <div className="p-2.5 bg-indigo-500/10 rounded-xl text-indigo-400">
          <Moon size={20} />
        </div>
        <h3 className="font-serif font-bold text-white text-xl tracking-tight">Sleep Analysis</h3>
      </div>

      <div className="space-y-6">
        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 block">
            Duration: <span className="text-white ml-1">{duration} Hours</span>
          </label>
          <input 
            type="range" min="1" max="15" step="0.5" 
            value={duration} onChange={(e) => setDuration(Number(e.target.value))}
            className="w-full h-1.5 bg-[#161922] rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
        </div>

        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 block">
            Quality: <span className="text-white ml-1">{quality}/5</span>
          </label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((q) => (
              <button
                key={q}
                onClick={() => setQuality(q)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all border ${
                  quality === q 
                    ? 'bg-indigo-500 border-indigo-400 text-slate-900 shadow-lg' 
                    : 'bg-[#161922] border-slate-800 text-slate-500'
                }`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button 
        onClick={getInsight}
        disabled={isLoading}
        className="w-full py-4 bg-[#161922] border border-slate-800 text-indigo-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
      >
        {isLoading ? "Processing..." : "Generate AI Insights"}
      </button>

      <AnimatePresence>
        {insight && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-indigo-500/5 border border-indigo-500/10 rounded-2xl p-4"
          >
            <p className="text-[10px] text-indigo-400 font-black uppercase tracking-widest mb-2 flex items-center gap-2">
              <Activity size={12} /> Sleep Protocol
            </p>
            <div className="text-xs text-slate-400 leading-relaxed prose prose-invert prose-sm">
              {insight}
            </div>
            <button 
              onClick={() => setInsight(null)}
              className="mt-4 text-[9px] text-slate-600 hover:text-slate-400 font-bold uppercase tracking-widest"
            >
              Clear Analysis
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function BMRCalculator() {
  const [age, setAge] = useState(25);
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(170);
  const [gender, setGender] = useState<'m' | 'f'>('m');

  // Mifflin-St Jeor Equation
  const bmr = gender === 'm' 
    ? (10 * weight) + (6.25 * height) - (5 * age) + 5
    : (10 * weight) + (6.25 * height) - (5 * age) - 161;

  return (
    <div className="bg-[#0f1117] rounded-[2rem] p-8 border border-slate-800/60 shadow-xl space-y-8">
      <div className="flex items-center gap-4">
        <div className="p-2.5 bg-purple-500/10 rounded-xl text-purple-400">
          <Ruler size={20} />
        </div>
        <h3 className="font-serif font-bold text-white text-xl tracking-tight">BMR Metrics</h3>
      </div>

      <div className="flex gap-3 p-1.5 bg-[#161922] rounded-2xl border border-slate-800/40">
        <button 
          onClick={() => setGender('m')}
          className={`flex-1 py-3 rounded-xl text-[10px] uppercase tracking-widest font-black transition-all ${gender === 'm' ? 'bg-teal-500 text-slate-900 shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
        >
          Male Core
        </button>
        <button 
          onClick={() => setGender('f')}
          className={`flex-1 py-3 rounded-xl text-[10px] uppercase tracking-widest font-black transition-all ${gender === 'f' ? 'bg-teal-500 text-slate-900 shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
        >
          Female Core
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Mass', val: weight, set: setWeight, min: 30, max: 200, unit: 'kg' },
          { label: 'Length', val: height, set: setHeight, min: 100, max: 230, unit: 'cm' },
          { label: 'Cycles', val: age, set: setAge, min: 15, max: 100, unit: 'yrs' },
        ].map((item) => (
          <div key={item.label} className="space-y-2">
            <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{item.label}</label>
            <input 
              type="number"
              value={item.val}
              onChange={(e) => item.set(Number(e.target.value))}
              className="w-full bg-[#0a0c10] border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-500 transition-all font-bold"
            />
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-slate-800/40">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Basal Metabolism</span>
          <span className="text-3xl font-serif text-white">{Math.round(bmr)} <span className="text-xs text-slate-600 font-sans font-medium tracking-normal italic ml-1">kcal/24h</span></span>
        </div>
        <p className="text-[10px] text-slate-500 mt-4 leading-relaxed italic opacity-60 font-medium">
          Quantified energy expenditure required for cellular homeostasis in a neutrally temperate environment.
        </p>
      </div>
    </div>
  );
}
