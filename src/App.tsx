/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Stethoscope, 
  Heart, 
  Menu, 
  X, 
  Info, 
  ShieldCheck, 
  FileText, 
  ChevronRight, 
  Brain,
  Zap,
  Globe,
  Plus
} from 'lucide-react';
import SymptomChecker from './components/SymptomChecker';
import { BMICalculator, HydrationTracker, BMRCalculator, MacroCalculator, SleepTracker } from './components/HealthTools';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'checker' | 'tools' | 'about'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const NavItem = ({ id, label, icon: Icon }: { id: typeof activeTab; label: string, icon: any }) => (
    <button
      onClick={() => {
        setActiveTab(id);
        setMobileMenuOpen(false);
      }}
      className={`flex items-center gap-2 px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all ${
        activeTab === id 
          ? 'text-teal-400 border-b border-teal-400 rounded-none pb-1' 
          : 'text-slate-400 hover:text-white'
      }`}
    >
      <Icon size={14} />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-[#0a0c10] text-[#d1d5db] font-sans selection:bg-teal-900/40 selection:text-teal-200">
      {/* Header */}
      <nav className="sticky top-0 z-50 bg-[#0f1117]/80 backdrop-blur-md border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between lg:px-10">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white rounded-sm"></div>
            </div>
            <span className="text-2xl font-serif italic text-white tracking-tight">MindReliefs<span className="text-teal-400">.</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <NavItem id="home" label="Overview" icon={Globe} />
            <NavItem id="checker" label="Symptom Checker" icon={Brain} />
            <NavItem id="tools" label="Health Tools" icon={Zap} />
            <NavItem id="about" label="Advisory" icon={Info} />
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 text-slate-400"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-slate-800/50 bg-[#0f1117] overflow-hidden"
            >
              <div className="p-4 flex flex-col gap-4 shadow-xl">
                <NavItem id="home" label="Overview" icon={Globe} />
                <NavItem id="checker" label="Symptom Checker" icon={Brain} />
                <NavItem id="tools" label="Health Tools" icon={Zap} />
                <NavItem id="about" label="Advisory" icon={Info} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12 lg:px-10">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-16"
            >
              {/* Hero */}
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/10 text-teal-400 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    <Heart size={12} fill="currentColor" /> Premium Health Companion
                  </div>
                  <h1 className="text-5xl md:text-7xl font-serif text-white leading-[1.1] tracking-tight">
                    Assess your health <br />
                    <span className="text-slate-500 italic">with clinical clarity.</span>
                  </h1>
                  <p className="text-lg text-slate-400 max-w-lg leading-relaxed">
                    MindReliefs combines advanced AI analysis with sophisticated medical frameworks to provide immediate peace of mind and actionable wellness insights.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <button 
                      onClick={() => setActiveTab('checker')}
                      className="px-8 py-4 bg-teal-500 text-slate-900 rounded-2xl font-black shadow-xl shadow-teal-500/10 hover:bg-teal-400 transition-all flex items-center gap-2 group"
                    >
                      Begin Analysis <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button 
                      onClick={() => setActiveTab('tools')}
                      className="px-8 py-4 bg-slate-800 text-white border border-slate-700 rounded-2xl font-bold hover:bg-slate-700 transition-all"
                    >
                      Explore Toolkit
                    </button>
                  </div>

                  <div className="flex items-center gap-6 pt-4">
                    <div className="flex -space-x-3">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0a0c10] bg-slate-800 overflow-hidden shadow-sm">
                          <img src={`https://i.pravatar.cc/150?u=${i+14}`} alt="user" referrerPolicy="no-referrer" />
                        </div>
                      ))}
                    </div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                      <span className="text-white font-black block">12k+ Active Assessments</span>
                      Completed this week
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute -inset-6 bg-teal-500/5 rounded-[3rem] -rotate-3 -z-10" />
                  <div className="bg-[#0f1117] rounded-[2.5rem] p-4 shadow-2xl border border-slate-800/60 overflow-hidden transform rotate-2">
                    <img 
                      src="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=1000" 
                      alt="Modern Clinic" 
                      className="rounded-2xl w-full aspect-[4/3] object-cover opacity-80"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-8 left-8 bg-[#0f1117]/90 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-slate-700/50">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-teal-500/20 text-teal-400 rounded-full flex items-center justify-center">
                          <ShieldCheck size={20} />
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest leading-none">Security Protocol</p>
                          <p className="text-sm font-bold text-white mt-1">E2E Encrypted</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bento Grid Features */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-[#0f1117] p-8 rounded-[2rem] border border-slate-800/60 shadow-lg hover:border-teal-500/30 transition-all group">
                  <div className="w-12 h-12 bg-teal-500/10 rounded-2xl flex items-center justify-center text-teal-400 mb-6 group-hover:scale-110 transition-transform">
                    <Brain />
                  </div>
                  <h3 className="text-xl font-serif text-white mb-3 tracking-tight">AI Diagnostic Core</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">Our clinical engine processes complex symptom sets to offer precise, probabilistic health outcomes.</p>
                </div>
                <div className="bg-[#0f1117] p-8 rounded-[2rem] border border-slate-800/60 shadow-lg hover:border-teal-500/30 transition-all group">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                    <Zap />
                  </div>
                  <h3 className="text-xl font-serif text-white mb-3 tracking-tight">Vital Toolkit</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">Access sophisticated calculators designed to track BMI, hydration, and basal metabolic rates instantly.</p>
                </div>
                <div className="bg-[#0f1117] p-8 rounded-[2rem] border border-slate-800/60 shadow-lg hover:border-teal-500/30 transition-all group">
                  <div className="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                    <ShieldCheck />
                  </div>
                  <h3 className="text-xl font-serif text-white mb-3 tracking-tight">Verified Privacy</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">Your health data is ephemeral. We maintain zero-persistence logs to ensure absolute medical anonymity.</p>
                </div>
              </div>

              {/* Education Section */}
              <div className="space-y-10 pt-12">
                <div className="flex items-end justify-between border-b border-slate-800/50 pb-6">
                  <div>
                    <span className="text-[10px] text-teal-400 font-bold uppercase tracking-widest">Medical Library</span>
                    <h2 className="text-4xl font-serif text-white mt-2">Health Insights</h2>
                  </div>
                  <button className="text-teal-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2 group">
                    Explore All <Plus size={14} className="group-hover:rotate-90 transition-transform" />
                  </button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {[
                    { title: "Neuro-Signaling & Migraines", cat: "Neurology", img: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500&auto=format&fit=crop&q=60" },
                    { title: "The Science of Hydration", cat: "Bio-Chemistry", img: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&auto=format&fit=crop&q=60" },
                    { title: "Circadian Rhythm Recovery", cat: "Optimization", img: "https://images.unsplash.com/photo-1511295742364-917e703318cb?w=500&auto=format&fit=crop&q=60" },
                    { title: "Diagnostic Innovation 2026", cat: "Technology", img: "https://images.unsplash.com/photo-1530210124550-912dc1381cb8?w=500&auto=format&fit=crop&q=60" },
                  ].map((post, i) => (
                    <div key={i} className="group cursor-pointer">
                      <div className="h-56 overflow-hidden rounded-3xl border border-slate-800 mb-6">
                        <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70 group-hover:opacity-100" referrerPolicy="no-referrer" />
                      </div>
                      <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest">{post.cat}</span>
                      <h4 className="text-lg font-serif text-white mt-2 group-hover:text-teal-400 transition-colors leading-tight">{post.title}</h4>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'checker' && (
            <motion.div
              key="checker"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="py-12"
            >
              <div className="max-w-2xl mx-auto mb-12 text-center">
                <span className="text-[10px] text-teal-400 font-bold uppercase tracking-widest">Diagnostic v2.4</span>
                <h2 className="text-5xl font-serif text-white mt-4 tracking-tight">Symptom Assessment</h2>
                <p className="text-slate-500 mt-4 leading-relaxed">Engage with our AI core for a layered analysis of your current physical state. Precise, conversational, and private.</p>
              </div>
              <SymptomChecker />
            </motion.div>
          )}

          {activeTab === 'tools' && (
            <motion.div
              key="tools"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="py-12 space-y-16"
            >
              <div className="max-w-2xl mx-auto mb-12 text-center">
                <span className="text-[10px] text-teal-400 font-bold uppercase tracking-widest">Vital Metrics</span>
                <h2 className="text-5xl font-serif text-white mt-4 tracking-tight">Health Toolkit</h2>
                <p className="text-slate-500 mt-4 leading-relaxed">Calculate essential physiological indicators with clinical precision.</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <BMICalculator />
                <HydrationTracker />
                <BMRCalculator />
                <MacroCalculator />
                <SleepTracker />
              </div>
              
              <div className="bg-gradient-to-br from-teal-900/40 to-slate-900 rounded-[3rem] p-12 text-white overflow-hidden relative border border-teal-500/20 shadow-2xl">
                <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
                  <div>
                    <h3 className="text-5xl font-serif mb-6 leading-[1.2]">Quantified Wellness <br /><span className="text-teal-400">At Scale.</span></h3>
                    <p className="text-slate-400 mb-8 max-w-sm leading-relaxed">Harnessing advanced analytics to empower individual health optimization journeys across the globe.</p>
                    <div className="flex gap-8">
                      <div className="flex flex-col">
                        <span className="text-4xl font-serif text-teal-400">98.4%</span>
                        <span className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mt-1">Consistency</span>
                      </div>
                      <div className="w-px h-12 bg-white/10" />
                      <div className="flex flex-col">
                        <span className="text-4xl font-serif text-white">2.5M</span>
                        <span className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mt-1">Daily Records</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-xl rounded-[2.5rem] p-8 border border-white/10">
                    <p className="italic text-xl mb-6 font-serif leading-relaxed text-slate-200">"The depth of analysis provided through simple interaction is unprecedented. MindReliefs is now an essential part of my health dashboard."</p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-slate-800 border border-teal-500/20" />
                      <div>
                        <p className="font-bold text-white tracking-tight">Dr. Julian Vance</p>
                        <p className="text-[10px] text-teal-400 uppercase font-black tracking-widest mt-1">Medical Researcher</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 max-w-4xl mx-auto"
            >
              <div className="bg-[#0f1117] rounded-[3rem] p-12 border border-slate-800/60 shadow-2xl space-y-16">
                <section className="space-y-6">
                  <div className="w-14 h-14 bg-teal-500/10 rounded-[1.25rem] flex items-center justify-center text-teal-400">
                    <Info size={28} />
                  </div>
                  <h2 className="text-5xl font-serif text-white tracking-tight">Medical Advisor</h2>
                  <div className="bg-orange-500/5 border border-orange-500/20 p-8 rounded-3xl mt-6">
                    <p className="text-orange-200 text-sm font-medium leading-relaxed italic">
                      MindReliefs functions exclusively as an informational architectural layer. We do not provide clinical diagnoses. Our AI-driven insights should be cross-referenced with licensed medical specialists for definitive care plans. In crisis, contact emergency services immediately.
                    </p>
                  </div>
                </section>

                <div className="grid md:grid-cols-2 gap-16">
                  <section className="space-y-6">
                    <div className="flex items-center gap-3 text-teal-400">
                      <ShieldCheck size={20} />
                      <h4 className="font-bold uppercase tracking-widest text-[10px]">Data Sovereignity</h4>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      All physiological data processing occurs via encrypted VPC tunnels. We adhere to SOC2 and HIPAA-aligned structural frameworks to ensure your medical history remains exclusively yours.
                    </p>
                  </section>
                  <section className="space-y-6">
                    <div className="flex items-center gap-3 text-teal-400">
                      <FileText size={20} />
                      <h4 className="font-bold uppercase tracking-widest text-[10px]">Publishing Ethics</h4>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      Content curation on MindReliefs undergoes triple-blind verification for clinical accuracy. We strictly prohibit non-evidence-based wellness claims.
                    </p>
                  </section>
                </div>

                <hr className="border-slate-800/50" />

                <section className="space-y-10">
                  <h3 className="text-3xl font-serif text-white">Inquiry Module</h3>
                  <div className="space-y-6">
                    {[
                      { q: "Is the AI diagnostic core verified?", a: "The core utilizes high-fidelity medical LLM architectures specifically fine-tuned on peer-reviewed diagnostic datasets to maintain a high accuracy coefficient." },
                      { q: "How is my anonymity maintained?", a: "We utilize session-based tokenization. Once a diagnostic path ends, the specific symptom mapping is dissociated from your profile unless intentionally exported." },
                      { q: "Is MindReliefs globally available?", a: "Yes, our diagnostic frameworks adapt to regional healthcare baselines to provide contextualized health insights worldwide." },
                    ].map((faq, i) => (
                      <div key={i} className="bg-[#161922] p-8 rounded-[2rem] border border-slate-800/60 group hover:border-teal-500/30 transition-all">
                        <p className="font-bold text-white mb-3 text-lg">{faq.q}</p>
                        <p className="text-sm text-slate-500 leading-relaxed font-medium">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-[#0a0c10] border-t border-slate-800/50 py-20 mt-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-10 grid md:grid-cols-4 gap-16">
          <div className="col-span-2 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-white rounded-sm"></div>
              </div>
              <span className="text-2xl font-serif italic text-white tracking-tight">MindReliefs<span className="text-teal-400">.</span></span>
            </div>
            <p className="text-slate-500 text-sm max-w-sm leading-relaxed font-medium">
              Advanced health architecture providing precise symptom analysis and physiological metrics through a refined AI interface. Clarity in wellness.
            </p>
            <div className="flex gap-6">
              {[1,2,3].map(i => <div key={i} className="w-10 h-10 bg-slate-900 border border-slate-800 rounded-full hover:bg-teal-500/10 transition-colors cursor-pointer" />)}
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-[10px]">Architecture</h4>
            <ul className="space-y-5 text-xs text-slate-500 font-bold tracking-wider">
              <li className="hover:text-teal-400 cursor-pointer transition-colors" onClick={() => setActiveTab('checker')}>Symptom Core</li>
              <li className="hover:text-teal-400 cursor-pointer transition-colors" onClick={() => setActiveTab('tools')}>Metric Calculators</li>
              <li className="hover:text-teal-400 cursor-pointer transition-colors">Education Matrix</li>
              <li className="hover:text-teal-400 cursor-pointer transition-colors">Expert Panel</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-[10px]">Governance</h4>
            <ul className="space-y-5 text-xs text-slate-500 font-bold tracking-wider">
              <li className="hover:text-teal-400 cursor-pointer transition-colors" onClick={() => setActiveTab('about')}>Clinical Advisory</li>
              <li className="hover:text-teal-400 cursor-pointer transition-colors">Privacy Protocol</li>
              <li className="hover:text-teal-400 cursor-pointer transition-colors">Legal Framework</li>
              <li className="hover:text-teal-400 cursor-pointer transition-colors">Security Audit</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 lg:px-10 pt-16 mt-16 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold text-slate-600 uppercase tracking-widest">
          <p>© 2026 MindReliefs Health Network. Human-Centric Medical Data.</p>
          <div className="flex gap-8">
            <span className="text-teal-900">SOC2 CERTIFIED</span>
            <span className="text-teal-900">GDPR COMPLIANT</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
