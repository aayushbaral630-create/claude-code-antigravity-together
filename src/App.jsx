import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  BarChart3, 
  Target, 
  Zap, 
  Megaphone, 
  Globe, 
  Users,
  ChevronDown,
  CheckCircle2,
  Mail,
  User,
  MessageSquare
} from 'lucide-react';

const FadeIn = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [openFaq, setOpenFaq] = useState(0);

  const features = [
    { icon: <Target className="w-6 h-6 text-red-500" />, title: "Precision Targeting", desc: "Reach the exact audience that drives highest lifetime value." },
    { icon: <Zap className="w-6 h-6 text-red-500" />, title: "AI-Powered Ad Copy", desc: "Generate high-converting creative variants in milliseconds." },
    { icon: <BarChart3 className="w-6 h-6 text-red-500" />, title: "Advanced Analytics", desc: "See your actual ROI across every paid and organic channel." },
    { icon: <Megaphone className="w-6 h-6 text-red-500" />, title: "Omnichannel Scale", desc: "Dominate horizontally across Meta, Google, TikTok, and X." },
    { icon: <Globe className="w-6 h-6 text-red-500" />, title: "Web Dominance", desc: "Conversion-optimized landing pages that turn clicks to cash." },
    { icon: <Users className="w-6 h-6 text-red-500" />, title: "Strategic Counsel", desc: "1-on-1 scaling roadmaps designed by industry veterans." },
  ];

  const faqs = [
    { q: "How fast will I see a return on ad spend (ROAS)?", a: "While every business scales differently, our data-driven frameworks typically show positive momentum within the first 14 to 30 days." },
    { q: "Do you handle the creative content as well?", a: "Yes. From AI-accelerated copy to high-end video production, our creative team acts as an extension of your brand." },
    { q: "What monthly ad spend do you typically require?", a: "We partner optimally with brands spending a minimum of $10,000/mo, though we evaluate high-potential startups on a case-by-case basis." },
    { q: "How often do we get performance reports?", a: "You'll have access to a real-time dashboard 24/7, plus a strategic breakdown with your account manager bi-weekly." },
    { q: "Is there a long-term contract lock-in?", a: "We believe in earning our keep. We operate on a month-to-month basis after an initial 90-day accelerator period." },
  ];

  const steps = [
    { title: "Deep Audit & Strategy", desc: "We map your current ecosystem and identify scaling bottlenecks." },
    { title: "Infrastructure & Launch", desc: "Deploying high-converting funnels and data tracking." },
    { title: "Scale & Optimize", desc: "Rapid A/B testing and algorithmic budget allocation." }
  ];

  return (
    <div className="min-h-screen bg-black text-slate-300 font-sans selection:bg-red-500/30 overflow-x-hidden relative">
      <div className="hero-glow"></div>
      
      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 left-0 bg-black/60 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-black tracking-tighter text-white">
            NEXUS<span className="text-red-500">.</span>
          </div>
          <button className="hidden md:flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-6 py-2.5 rounded-full font-medium transition-colors border border-white/10">
            Consultation
          </button>
        </div>
      </nav>

      <main className="pt-20">
        {/* 1. Hero Section */}
        <section className="relative pt-24 pb-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-red-500/30 bg-red-500/10 text-red-400 font-semibold text-sm">
                Next-Gen Marketing Agency
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] mb-6 tracking-tight">
                Dominate markets with <span className="text-gradient">data & precision.</span>
              </h1>
              <p className="text-xl text-slate-400 mb-10 max-w-lg leading-relaxed">
                We synthesize AI-driven creatives, targeted media buying, and elite web architecture to ruthlessly scale your bottom line.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold transition-all shadow-[0_0_30px_rgba(220,38,38,0.4)] hover:shadow-[0_0_40px_rgba(220,38,38,0.6)] flex items-center gap-2 hover:gap-3">
                  Unlock your business potential
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-red-600/20 to-transparent blur-3xl rounded-full"></div>
              <div className="relative glass-panel rounded-3xl border border-white/10 bg-white/[0.02] p-2 backdrop-blur-xl shrink-0 shadow-2xl overflow-hidden aspect-[4/3]">
                 <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent"></div>
                 <div className="h-full w-full bg-[#0a0a0a] rounded-2xl flex items-center justify-center border border-white/5 relative overflow-hidden">
                   {/* Abstract graphic */}
                   <div className="absolute w-[200%] h-[200%] -top-1/2 -left-1/2 rounded-full border border-white/5 animate-[spin_60s_linear_infinite]"></div>
                   <div className="absolute w-[150%] h-[150%] -top-1/4 -left-1/4 rounded-full border border-white/5 animate-[spin_40s_linear_infinite_reverse]"></div>
                   <BarChart3 className="w-32 h-32 text-red-500/40 relative z-10" />
                 </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3. Social Proof */}
        <section className="border-y border-white/5 bg-black/50 py-12 relative z-10">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-center text-sm font-semibold text-slate-500 uppercase tracking-widest mb-8">Trusted by industry disruptors</p>
            <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              {/* SVG placeholders for logos */}
              {['ACME', 'GLOBEX', 'SOYUZ', 'INITRO', 'UMBRELLA'].map((logo, i) => (
                <div key={i} className="flex items-center gap-2 text-xl font-bold font-serif text-white/80">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <div className="w-3 h-3 bg-red-500 rounded-sm rotate-45"></div>
                  </div>
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Stats Bar (Moved up for impact) */}
        <section className="py-24 relative">
          <div className="max-w-7xl mx-auto px-6">
             <div className="grid md:grid-cols-4 gap-8 rounded-3xl border border-red-500/10 bg-red-950/10 p-12 backdrop-blur-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 blur-[100px] rounded-full"></div>
               {[
                 { label: "Revenue Generated", val: "$85M+" },
                 { label: "Avg. ROI Increase", val: "312%" },
                 { label: "Active Campaigns", val: "840+" },
                 { label: "Waitlist Rating", val: "4.8/5" }
               ].map((stat, i) => (
                 <div key={i} className="text-center">
                   <FadeIn delay={i * 0.1}>
                     <div className="text-4xl md:text-5xl font-black text-white mb-2">{stat.val}</div>
                     <div className="text-red-400 font-medium tracking-wide uppercase text-sm">{stat.label}</div>
                   </FadeIn>
                 </div>
               ))}
             </div>
          </div>
        </section>

        {/* 2. Features */}
        <section className="py-24 bg-[#020003]">
          <div className="max-w-7xl mx-auto px-6">
            <FadeIn>
              <div className="text-center max-w-3xl mx-auto mb-20">
                <h2 className="text-4xl md:text-5xl font-black text-white mb-6">The architecture of growth</h2>
                <p className="text-xl text-slate-400">Everything you need to bypass competitors and secure market share, engineered into one hyper-efficient ecosystem.</p>
              </div>
            </FadeIn>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-red-500/30 hover:bg-white/[0.04] transition-all group h-full">
                    <div className="w-14 h-14 rounded-xl bg-red-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* 6. How it works */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <FadeIn>
              <div className="mb-20">
                <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Execution Protocol</h2>
                <p className="text-xl text-slate-400">Our signature 3-phase methodology to absolute scale.</p>
              </div>
            </FadeIn>

            <div className="grid md:grid-cols-3 gap-8 relative">
              <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-px bg-gradient-to-r from-red-500/0 via-red-500/50 to-red-500/0 z-0"></div>
              {steps.map((step, i) => (
                <FadeIn key={i} delay={i * 0.2}>
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-black border-2 border-red-500 text-red-500 flex items-center justify-center text-2xl font-black mb-8 shadow-[0_0_20px_rgba(239,68,68,0.3)]">
                      0{i + 1}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                    <p className="text-slate-400">{step.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Testimonials */}
        <section className="py-24 bg-[#020003] border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-black text-center text-white mb-20">Don't just take our word for it</h2>
            </FadeIn>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Marcus Chen", title: "CMO, ElevateTech", quote: "They didn't just run ads; they restructured our entire conversion funnel. We saw a 400% increase in qualified pipeline within 60 days." },
                { name: "Sarah Jenkins", title: "Founder, Aura Beauty", quote: "The AI creative generation is mind-blowing. Our cost-per-acquisition dropped by half while we doubled our daily ad spend." },
                { name: "David Althaus", title: "Director of Growth, FinCore", quote: "Finally, an agency that understands unit economics. Their strategic counsel has been as valuable as their media buying." }
              ].map((test, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 h-full relative">
                    <div className="text-red-500 opacity-20 text-6xl absolute top-4 right-6 font-serif">"</div>
                    <p className="text-slate-300 mb-8 relative z-10 text-lg italic">"{test.quote}"</p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-red-600 to-black p-0.5">
                        <div className="w-full h-full rounded-full bg-slate-900 border border-white/10"></div>
                      </div>
                      <div>
                        <div className="font-bold text-white">{test.name}</div>
                        <div className="text-sm text-red-400">{test.title}</div>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* 8. FAQ */}
        <section className="py-32">
          <div className="max-w-3xl mx-auto px-6">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-black text-center text-white mb-16">Intelligence Briefing</h2>
            </FadeIn>
            
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <button 
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 ${openFaq === i ? 'bg-white/[0.05] border-red-500/30' : 'bg-transparent border-white/5 hover:border-white/20'}`}
                  >
                    <div className="flex justify-between items-center gap-4">
                      <h3 className="text-lg font-bold text-white">{faq.q}</h3>
                      <ChevronDown className={`w-5 h-5 text-red-500 transition-transform duration-300 shrink-0 ${openFaq === i ? 'rotate-180' : ''}`} />
                    </div>
                    <AnimatePresence>
                      {openFaq === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-4 text-slate-400 leading-relaxed">{faq.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Contact form */}
        <section className="py-24 bg-[#020003] border-t border-white/5 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-600/5 blur-[120px] rounded-full pointer-events-none"></div>
          
          <div className="max-w-5xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
                Ready to dominate<br/>your sector?
              </h2>
              <p className="text-xl text-slate-400 mb-10">
                Stop bleeding capital on inefficient ads. Secure your consultation and let's construct your scaling architecture.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-slate-300">
                  <CheckCircle2 className="text-red-500 w-6 h-6" /> Priority system audit
                </div>
                <div className="flex items-center gap-4 text-slate-300">
                  <CheckCircle2 className="text-red-500 w-6 h-6" /> Competitor blindspot analysis
                </div>
                <div className="flex items-center gap-4 text-slate-300">
                  <CheckCircle2 className="text-red-500 w-6 h-6" /> Revenue projection mapping
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <form className="bg-white/[0.03] border border-white/10 p-8 rounded-3xl backdrop-blur-xl" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-3.5 w-5 h-5 text-slate-500" />
                      <input type="text" placeholder="John Doe" className="w-full bg-black/50 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-red-500/50 focus:bg-white/[0.05] transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Work Email</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-3.5 w-5 h-5 text-slate-500" />
                      <input type="email" placeholder="john@company.com" className="w-full bg-black/50 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-red-500/50 focus:bg-white/[0.05] transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Project Details</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-3.5 w-5 h-5 text-slate-500" />
                      <textarea placeholder="Tell us about your current MRR and scaling goals..." rows={4} className="w-full bg-black/50 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-red-500/50 focus:bg-white/[0.05] transition-all resize-none"></textarea>
                    </div>
                  </div>
                  <button className="w-full bg-red-600 hover:bg-red-700 text-white rounded-xl py-4 font-bold transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:shadow-[0_0_30px_rgba(220,38,38,0.5)]">
                    Unlock your business potential
                  </button>
                </div>
              </form>
            </FadeIn>
          </div>
        </section>
      </main>

      {/* 4. Footer */}
      <footer className="bg-black border-t border-white/10 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2 md:col-span-1">
              <div className="text-2xl font-black tracking-tighter text-white mb-6">
                NEXUS<span className="text-red-500">.</span>
              </div>
              <p className="text-slate-500 text-sm">
                Engineering growth mechanisms for businesses ready to scale aggressively and dominate their market cap.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Services</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-red-400 transition-colors">Media Buying</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">AI Content Creation</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Web Architecture</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Strategic Counsel</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Company</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-red-400 transition-colors">About</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Legal</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-red-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-slate-600 text-sm">
              © 2026 Nexus Agency. All rights reserved. Built with precision.
            </div>
            <div className="flex gap-4">
              {/* Optional social icons could go here */}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
