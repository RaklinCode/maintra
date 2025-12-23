import React, { useState } from 'react';
import {
  Shield,
  Cpu,
  Zap,
  CheckCircle2,
  MessageSquare,
  Globe,
  Bot,
  Code2,
  BarChart3,
  Menu,
  X,
  Send,
  Rocket,
  CreditCard,
  Lock,
  ArrowRight,
  ArrowLeft,
  Info,
  Check,
  ExternalLink
} from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);
  const [trialStep, setTrialStep] = useState(1); // 1: Info/Plan, 2: Payment
  const [selectedPlan, setSelectedPlan] = useState('growth');
  const [paymentMethod, setPaymentMethod] = useState('stripe'); // 'stripe' or 'paypal'
  const [formSubmitted, setFormSubmitted] = useState(false);

  const pricing = {
    standard: {
      name: "Standard",
      monthly: 199,
      hasTrial: true,
      features: [
        "Core Security Updates",
        "Weekly Cloud Backups",
        "Performance Optimization",
        "Basic AI Chatbot Integration",
        "24/7 Uptime Monitoring",
        "Email Support"
      ]
    },
    growth: {
      name: "Growth",
      monthly: 699,
      hasTrial: true,
      features: [
        "Everything in Standard",
        "Custom AI Support Agent",
        "AI SEO Content Automation",
        "Lead Gen Workflow Design",
        "Monthly Tech Audit",
        "Priority Support"
      ]
    },
    enterprise: {
      name: "Enterprise",
      monthly: 2499,
      hasTrial: false,
      features: [
        "Everything in Growth",
        "Predictive Analytics Layer",
        "Custom API Integrations",
        "White-Glove Migration",
        "Dedicated Success Manager",
        "SLA Guarantee"
      ]
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const startTrial = (planKey) => {
    setSelectedPlan(planKey);
    setIsTrialModalOpen(true);
    setTrialStep(1);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (trialStep === 1) {
      setTrialStep(2);
    } else {
      setFormSubmitted(true);
      setTimeout(() => {
        closeModal();
      }, 3000);
    }
  };

  const closeModal = () => {
    setIsTrialModalOpen(false);
    setTrialStep(1);
    setFormSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-700">

      {/* Trial Modal Overlay */}
      {isTrialModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={closeModal} />
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg relative z-10 overflow-hidden transform transition-all">
            <div className="p-8">
              <button onClick={closeModal} className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600 transition-colors">
                <X className="w-6 h-6" />
              </button>

              {formSubmitted ? (
                <div className="py-12 text-center animate-in fade-in zoom-in duration-300">
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-2">Welcome Aboard!</h3>
                  <p className="text-slate-500 max-w-xs mx-auto">
                    Your {pricing[selectedPlan].name} trial is now active. You have full access to Maintra for 30 days.
                  </p>
                </div>
              ) : (
                <div className="animate-in slide-in-from-bottom-4 duration-300">
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-slate-900 mb-1">Start Your Free Trial</h3>
                    <p className="text-slate-500 text-sm">Secure verification to start your 30-day transformation.</p>
                  </div>

                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    {trialStep === 1 ? (
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Selected Tier</label>
                          <div className="grid grid-cols-2 gap-3">
                            {['standard', 'growth'].map((planKey) => (
                              <button
                                key={planKey}
                                type="button"
                                onClick={() => setSelectedPlan(planKey)}
                                className={`p-4 rounded-2xl border-2 text-left transition-all ${selectedPlan === planKey
                                    ? 'border-indigo-600 bg-indigo-50 shadow-sm'
                                    : 'border-slate-100 hover:border-slate-200'
                                  }`}
                              >
                                <div className="flex justify-between items-start mb-1">
                                  <span className={`font-bold ${selectedPlan === planKey ? 'text-indigo-600' : 'text-slate-900'}`}>
                                    {pricing[planKey].name}
                                  </span>
                                  {selectedPlan === planKey && <Check className="w-4 h-4 text-indigo-600" />}
                                </div>
                                <div className="text-xs text-slate-500">
                                  ${pricing[planKey].monthly}/mo after trial
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Account Info</label>
                          <input required type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 outline-none" />
                          <input required type="email" placeholder="Work Email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 outline-none" />
                        </div>

                        <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 group">
                          Continue to Secure Payment
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-5 animate-in slide-in-from-right-8 duration-300">
                        <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">30-Day Trial of</span>
                            <span className="font-bold text-slate-900">{pricing[selectedPlan].name}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Trial Balance</span>
                            <span className="font-bold text-emerald-600">$0.00</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setPaymentMethod('stripe')}
                            className={`flex flex-col items-center justify-center gap-1 p-4 rounded-xl border-2 transition-all font-bold ${paymentMethod === 'stripe' ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-slate-100 bg-slate-50 text-slate-400'}`}
                          >
                            <span className="text-sm">Stripe / Card</span>
                            <div className="flex gap-1">
                              <div className="w-6 h-3.5 bg-slate-300 rounded-sm" />
                              <div className="w-6 h-3.5 bg-slate-300 rounded-sm" />
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setPaymentMethod('paypal')}
                            className={`flex flex-col items-center justify-center gap-1 p-4 rounded-xl border-2 transition-all font-bold ${paymentMethod === 'paypal' ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-slate-100 bg-slate-50 text-slate-400'}`}
                          >
                            <span className="text-sm italic">PayPal</span>
                            <div className="flex gap-1">
                              <div className="w-3 h-3 bg-blue-400 rounded-full" />
                              <div className="w-3 h-3 bg-blue-600 rounded-full" />
                            </div>
                          </button>
                        </div>

                        {paymentMethod === 'stripe' ? (
                          <div className="space-y-4">
                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                              <div className="flex items-center justify-between mb-4">
                                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                                  <Lock className="w-3 h-3" /> Secure Card Entry
                                </span>
                                <span className="text-[10px] text-slate-400 font-medium">Powered by Stripe</span>
                              </div>
                              <div className="space-y-4">
                                <div className="relative">
                                  <input required type="text" placeholder="Card number" className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:ring-1 focus:ring-indigo-500 bg-white outline-none text-sm" />
                                  <CreditCard className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                  <input required type="text" placeholder="MM / YY" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-1 focus:ring-indigo-500 bg-white outline-none text-sm" />
                                  <input required type="text" placeholder="CVC" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-1 focus:ring-indigo-500 bg-white outline-none text-sm" />
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="p-10 text-center bg-blue-50/30 rounded-2xl border-2 border-dashed border-blue-200 flex flex-col items-center">
                            <Globe className="w-10 h-10 text-blue-600 mb-4 opacity-50" />
                            <p className="text-sm font-medium text-blue-900 mb-1">Authorization via PayPal</p>
                            <p className="text-xs text-blue-700/60 max-w-[200px]">You will be redirected to PayPal to verify your billing for the $0.00 trial.</p>
                          </div>
                        )}

                        <div className="flex gap-3 pt-2">
                          <button type="button" onClick={() => setTrialStep(1)} className="w-1/4 p-4 rounded-xl border border-slate-200 hover:bg-slate-50 transition-all flex items-center justify-center text-slate-400">
                            <ArrowLeft className="w-5 h-5" />
                          </button>
                          <button type="submit" className="flex-1 bg-indigo-600 text-white p-4 rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-100">
                            {paymentMethod === 'stripe' ? 'Activate Secure Trial' : 'Continue to PayPal'}
                            {paymentMethod === 'stripe' ? <Shield className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="flex items-start gap-2 text-[10px] text-slate-400 leading-tight">
                      <Info className="w-3 h-3 flex-shrink-0 mt-0.5" />
                      <span>Trial lasts 30 days. You will not be charged until the trial period expires. Easy cancellation at any time.</span>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="p-2 bg-indigo-600 rounded-lg shadow-indigo-100 shadow-md">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">Maintra</span>
            </div>

            <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
              <button onClick={() => scrollToSection('features')} className="hover:text-indigo-600 transition-colors">Features</button>
              <button onClick={() => scrollToSection('solutions')} className="hover:text-indigo-600 transition-colors">Solutions</button>
              <button onClick={() => scrollToSection('pricing')} className="hover:text-indigo-600 transition-colors">Pricing</button>
              <button onClick={() => startTrial('growth')} className="bg-indigo-600 text-white px-5 py-2.5 rounded-full hover:bg-indigo-700 shadow-md font-bold transition-all">Start Trial</button>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-semibold mb-6">
            <Rocket className="w-4 h-4" />
            <span>Modern Web Management: 30-Day Free Trial</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 max-w-4xl mx-auto leading-tight text-balance">
            Stop Maintaining. <br />
            <span className="text-indigo-600">Start Automating.</span>
          </h1>
          <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Premium website health + Custom AI infrastructure. One subscription. $0.00 today via Stripe or PayPal with <span className="font-bold text-slate-900 underline decoration-indigo-200">Maintra</span>.
          </p>
          <div className="flex flex-col items-center gap-6">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-lg mx-auto">
              <button onClick={() => startTrial('growth')} className="w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 shadow-xl shadow-indigo-200 flex items-center justify-center gap-2 group transition-all">
                Start Free Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="flex items-center gap-6 text-sm text-slate-400 font-medium">
              <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-emerald-500" /> Secure Checkout</span>
              <span className="flex items-center gap-1.5"><CreditCard className="w-4 h-4 text-slate-400" /> Stripe / PayPal Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">One Subscription, Complete Intelligence</h2>
            <p className="text-slate-600">The first-choice partner for brands looking to combine technical health with AI transformation.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Shield />, title: "Predictive Security", desc: "Automated threat intelligence that blocks attacks before they manifest. Real-time patching and audits." },
              { icon: <Bot />, title: "Custom Agents", desc: "Proprietary AI assistants trained on your internal data to handle users, leads, and support 24/7." },
              { icon: <Zap />, title: "Speed Optimization", desc: "Continuous performance audits and real-time code rewriting to maintain sub-second global load times." }
            ].map((p, i) => (
              <div key={i} className="p-10 rounded-[2.5rem] border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-2xl transition-all duration-300">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md mb-8 text-indigo-600">{p.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{p.title}</h3>
                <p className="text-slate-500 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section id="pricing" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">Select Your Trial Package</h2>
            <div className="flex items-center justify-center gap-4">
              <span className="text-sm text-slate-900 font-bold">Monthly</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
            {Object.keys(pricing).map((key) => {
              const p = pricing[key];
              const isGrowth = key === 'growth';
              return (
                <div key={key} className={`flex flex-col p-8 rounded-[2rem] border transition-all duration-300 ${isGrowth ? 'border-indigo-600 bg-indigo-50/20 shadow-2xl lg:scale-105 z-10' : 'border-slate-200 bg-white hover:border-slate-300'}`}>
                  {p.hasTrial && (
                    <div className="self-start px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded uppercase mb-4">30-Day Free Trial</div>
                  )}
                  <h3 className="text-xl font-bold mb-2">{p.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-black text-slate-900">${p.monthly}</span>
                    <span className="text-slate-500 text-sm ml-1">/mo</span>
                  </div>
                  <ul className="space-y-3 mb-10 flex-grow">
                    {p.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => p.hasTrial ? startTrial(key) : window.location.href = "mailto:hello@maintra.ai"}
                    className={`w-full py-4 rounded-xl font-bold transition-all uppercase tracking-widest text-[10px] ${isGrowth ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'border-2 border-slate-900 hover:bg-slate-900 hover:text-white'}`}
                  >
                    {p.hasTrial ? 'Start Free Trial' : 'Contact Sales'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust Footer */}
      <footer className="bg-slate-900 text-white py-20 text-center border-t border-slate-800">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="p-2 bg-indigo-600 rounded-lg">
            <Cpu className="w-8 h-8 text-white" />
          </div>
          <span className="text-3xl font-bold tracking-tighter">Maintra</span>
        </div>
        <p className="text-slate-500 text-xs tracking-widest uppercase mb-8">Secure • Automated • Global Maintenance</p>
        <div className="flex justify-center gap-8 text-slate-600 text-[10px] font-bold uppercase tracking-widest">
          <span>PCI DSS Compliant Checkout</span>
          <span>SLA Guaranteed</span>
          <span>Verified by Stripe & PayPal</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
