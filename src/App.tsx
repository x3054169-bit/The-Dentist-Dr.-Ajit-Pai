/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Lenis from 'lenis';
import { 
  Phone, 
  Clock, 
  MapPin, 
  Star, 
  Menu, 
  X, 
  Stethoscope, 
  ShieldCheck, 
  HeartPulse,
  ArrowRight,
  Calendar,
  Instagram,
  Facebook,
  Twitter,
  MessageCircle,
  CheckCircle2
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Helper ---
const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

// --- Components ---

const FloatingActions = () => {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-4">
      <motion.a
        href="https://wa.me/917314973132"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl shadow-green-500/30"
      >
        <MessageCircle size={30} fill="currentColor" />
      </motion.a>
      <motion.a
        href="tel:07314973132"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl shadow-primary/30"
      >
        <Phone size={28} fill="currentColor" />
      </motion.a>
    </div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'Services', 'About', 'Testimonials', 'Contact'];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 py-4",
      isScrolled ? "py-2" : "py-6"
    )}>
      <div className={cn(
        "max-w-6xl mx-auto rounded-2xl transition-all duration-500 flex items-center justify-between px-6 py-3",
        isScrolled ? "bg-white/80 backdrop-blur-xl shadow-lg border border-white/20" : "bg-transparent"
      )}>
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('home')}>
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="text-white font-display font-bold text-xl">D</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-lg leading-none text-navy">The Dentist</span>
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Dr. Ajit Pai</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button 
              key={item} 
              onClick={() => scrollToSection(item.toLowerCase())} 
              className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors"
            >
              {item}
            </button>
          ))}
          <button 
            onClick={() => scrollToSection('contact')}
            className="bg-navy text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-primary transition-all shadow-lg shadow-navy/10"
          >
            Book Now
          </button>
        </div>

        <button className="md:hidden p-2 text-navy" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute top-full left-4 right-4 mt-2 bg-white rounded-3xl p-8 flex flex-col gap-6 md:hidden shadow-2xl border border-slate-100"
          >
            {navItems.map((item) => (
              <button 
                key={item} 
                onClick={() => { scrollToSection(item.toLowerCase()); setIsMenuOpen(false); }} 
                className="text-xl font-bold text-navy border-b border-slate-50 pb-2 text-left"
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => { scrollToSection('contact'); setIsMenuOpen(false); }}
              className="bg-primary text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20"
            >
              Make Appointment
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-16 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-soft">
      <div className="absolute top-0 right-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[100px] rounded-full" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-slate-100 text-primary text-xs font-bold uppercase tracking-wider mb-8">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
            Top Rated Clinic in Indore
          </div>
          <h1 className="text-5xl lg:text-8xl mb-8 leading-[1.05]">
            Redefining Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-dark">Dental Experience</span>
          </h1>
          <p className="text-lg lg:text-xl text-slate-500 mb-12 max-w-xl leading-relaxed">
            Premium care meets modern technology. Dr. Ajit Pai provides a gentle, pain-free approach to your perfect smile.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-primary text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-primary/30 hover:scale-105 transition-all flex items-center justify-center gap-3"
            >
              Book Appointment <ArrowRight size={20} />
            </button>
            <div className="flex items-center gap-4 px-6 py-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex -space-x-3">
                {[1,2,3].map(i => <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden"><img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Patient" referrerPolicy="no-referrer" /></div>)}
              </div>
              <div>
                <div className="flex text-accent"><Star size={12} fill="currentColor" /> <Star size={12} fill="currentColor" /> <Star size={12} fill="currentColor" /> <Star size={12} fill="currentColor" /> <Star size={12} fill="currentColor" /></div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">216+ Happy Patients</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} viewport={{ once: true }} className="relative hidden lg:block">
          <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src="https://images.unsplash.com/photo-1667133295308-9ef24f71952e?q=80&w=757&auto=format&fit=crop" 
              alt="The Dentist" 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer" 
            />
          </div>
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
          <div className="absolute -bottom-10 -left-10 glass-card p-8 rounded-3xl flex items-center gap-6 max-w-xs animate-bounce-slow">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary"><ShieldCheck size={32} /></div>
            <div><p className="font-bold text-navy">Pain-Free Care</p><p className="text-xs text-slate-500">Gentle touch guaranteed.</p></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  const stats = [
    { label: "Years Experience", value: "15+" },
    { label: "Happy Patients", value: "5000+" },
    { label: "Dental Awards", value: "12" },
    { label: "Success Rate", value: "99%" },
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square rounded-[40px] overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1074&auto=format&fit=crop" 
              alt="Dr. Ajit Pai" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-accent/20 rounded-full blur-3xl -z-10" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-6xl mb-8">Meet <span className="text-primary">Dr. Ajit Pai</span></h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            With over 15 years of experience, Dr. Ajit Pai has transformed thousands of smiles in Indore. His philosophy centers on compassionate care and utilizing the latest advancements in dental technology.
          </p>
          <p className="text-lg text-slate-600 mb-12 leading-relaxed">
            Our clinic is designed to provide a relaxing environment where patients feel at ease. We believe that a visit to the dentist should be a positive, stress-free experience.
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-display font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const list = [
    { title: "Cosmetic Dentistry", icon: <Star />, desc: "Whitening, veneers, and smile makeovers.", img: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1074&auto=format&fit=crop" },
    { title: "Dental Implants", icon: <Stethoscope />, desc: "Permanent solutions for missing teeth.", img: "https://images.unsplash.com/photo-1667133295315-820bb6481730?q=80&w=687&auto=format&fit=crop" },
    { title: "General Care", icon: <HeartPulse />, desc: "Routine checkups and preventative care.", img: "https://images.unsplash.com/photo-1667133295352-ef4c83620e8e?q=80&w=729&auto=format&fit=crop" }
  ];

  return (
    <section className="py-24 bg-slate-soft" id="services">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl lg:text-6xl mb-6">Expert Care for <span className="text-primary">Every Smile</span></h2>
            <p className="text-lg text-slate-500 leading-relaxed">We offer a full range of dental services using the latest technology to ensure your comfort and health.</p>
          </div>
          <button 
            onClick={() => scrollToSection('contact')}
            className="text-primary font-bold flex items-center gap-2 group"
          >
            View All Services <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {list.map((s, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ delay: i * 0.1 }} 
              viewport={{ once: true }} 
              className="group rounded-[32px] bg-white overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100"
            >
              <div className="aspect-video overflow-hidden">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              </div>
              <div className="p-10">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  {React.cloneElement(s.icon as React.ReactElement, { size: 24 })}
                </div>
                <h3 className="text-2xl mb-4">{s.title}</h3>
                <p className="text-slate-500 mb-8 leading-relaxed">{s.desc}</p>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-sm font-bold text-navy flex items-center gap-2 hover:text-primary transition-colors"
                >
                  Book Service <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Sumit Singh Chouhan", text: "Dr. Ajit Pai is our family dentist. He is incredibly deft; his work is so precise that you don't even feel the pain." },
    { name: "Sahil Arora", text: "I can’t thank Dr. Ajit Pai enough for the transformation. They combine skill, compassion, and results." },
    { name: "Vishal Khanna", text: "The best in Indore. He is so friendly and gives a lot of comfort while treatment." }
  ];

  return (
    <section className="py-24 bg-navy relative overflow-hidden" id="testimonials">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] bg-primary blur-[120px] rounded-full" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-6xl text-white mb-6">Trusted by <span className="text-primary">Indore</span></h2>
          <div className="flex items-center justify-center gap-4">
            <div className="flex text-accent"><Star size={20} fill="currentColor" /> <Star size={20} fill="currentColor" /> <Star size={20} fill="currentColor" /> <Star size={20} fill="currentColor" /> <Star size={20} fill="currentColor" /></div>
            <span className="text-white/60 font-bold">4.7/5 (216 Reviews)</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="bg-white/5 backdrop-blur-sm p-10 rounded-[40px] border border-white/10">
              <p className="text-xl text-white/80 italic mb-10 leading-relaxed">"{r.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">{r.name[0]}</div>
                <div><h4 className="text-white font-bold">{r.name}</h4><p className="text-[10px] text-white/40 uppercase tracking-widest">Verified Patient</p></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BookingForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-6xl mb-8 leading-tight">
              Ready to <span className="text-primary">Transform</span> Your Smile?
            </h2>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-lg">
              Book your appointment today and experience the difference of premium dental care. We'll get back to you within 24 hours to confirm.
            </p>
            <div className="aspect-video rounded-[32px] overflow-hidden shadow-xl border border-slate-100">
              <img 
                src="https://images.pexels.com/photos/5738735/pexels-photo-5738735.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Clinic Interior" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-soft p-10 rounded-[40px] shadow-2xl border border-white"
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h3 className="text-3xl mb-8">Book Appointment</h3>
                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Service</label>
                        <select required className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition-all">
                          <option>Cosmetic Dentistry</option>
                          <option>Implant Dentistry</option>
                          <option>General Care</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Name</label>
                        <input required type="text" placeholder="Your Name" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition-all" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Email</label>
                        <input required type="email" placeholder="Your Email" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Phone</label>
                        <input required type="tel" placeholder="Your Phone" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition-all" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Preferred Date</label>
                      <input required type="date" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition-all" />
                    </div>
                    <button 
                      disabled={loading}
                      className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all disabled:opacity-50 flex items-center justify-center gap-3"
                    >
                      {loading ? "Processing..." : "Confirm Appointment"}
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-3xl mb-4">Thank You!</h3>
                  <p className="text-slate-500 mb-8">Your appointment request has been received. We'll contact you shortly to confirm.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-primary font-bold hover:underline"
                  >
                    Book another appointment
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 mb-24">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-2xl">D</div>
              <h2 className="text-3xl font-display font-bold text-navy">The Dentist</h2>
            </div>
            <p className="text-xl text-slate-500 mb-12 leading-relaxed max-w-md">Providing world-class dental care with a gentle touch and modern technology in the heart of Indore.</p>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-navy font-bold"><div className="w-10 h-10 rounded-full bg-slate-soft flex items-center justify-center text-primary"><MapPin size={20} /></div> 19/6 Janjeerwala Square, New Palasia, Indore</div>
              <div className="flex items-center gap-4 text-navy font-bold"><div className="w-10 h-10 rounded-full bg-slate-soft flex items-center justify-center text-primary"><Phone size={20} /></div> 0731 497 3132</div>
              <div className="flex items-center gap-4 text-navy font-bold"><div className="w-10 h-10 rounded-full bg-slate-soft flex items-center justify-center text-primary"><Clock size={20} /></div> Mon - Sat: 10:00 AM - 6:00 PM</div>
            </div>
          </div>
          
          <div className="rounded-[40px] overflow-hidden shadow-2xl border border-slate-100 h-[450px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14720.187557664038!2d75.86295168715823!3d22.726498499999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd40b19723cd%3A0xaa1b642199a8c757!2sThe%20Dentist%3A%20Dr.%20Ajit%20Pai!5e0!3m2!1sen!2sin!4v1775207861232!5m2!1sen!2sin" 
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-slate-400 font-medium">© 2026 The Dentist. All rights reserved.</p>
          <div className="flex gap-6">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-12 h-12 rounded-full bg-slate-soft flex items-center justify-center text-navy hover:bg-primary hover:text-white transition-all"><Icon size={20} /></a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="min-h-screen selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <BookingForm />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
