import { useState, useEffect ,useRef } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import FramesPage from './pages/AllFrmes';

import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, ArrowRight, Eye, Glasses, ScanEye, 
  MapPin, Phone, Mail, Star, Clock,
  CheckCircle2, Circle, Quote, ChevronDown , MessageSquare, Send, Sparkles
} from 'lucide-react';

// --- Constants & Data ---

const NAV_ITEMS = [
  { label: "Home", id: "hero" },
  { label: "Studio", id: "about-studio" },
  { label: "Services", id: "services" },
  { label: "Collections", id: "collections" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "visit-contact" }
];

const SERVICES = [
  {
    title: "Comprehensive Exams",
    description: "Clinical assessments with state-of-the-art diagnostic equipment for precise prescriptions.",
    icon: ScanEye
  },
  {
    title: "Lens Optimization",
    description: "Customized solutions for screen work, night driving, and progressive needs.",
    icon: Eye
  },
  {
    title: "Frame Styling",
    description: "Guided frame selection tailored to face shape, lifestyle, and aesthetic preferences.",
    icon: Glasses
  },
  {
    title: "Contact Lens Fitting",
    description: "Specialized fittings and education for first-time and advanced wearers.",
    icon: Circle
  }
];

const COLLECTIONS = [
  {
    title: "Signature Essentials",
    description: "Everyday essentials with sculpted silhouettes.",
    tag: "Acetate",
    image: "https://i.pinimg.com/736x/dc/c2/6d/dcc26d0ad8f6ff644889a6d9499bddb7.jpg",
    color: "from-zinc-700 to-zinc-900"
  },
  {
    title: "Avant-Garde",
    description: "Statement pieces exploring bold forms.",
    tag: "Limited",
    image: "https://i.pinimg.com/736x/e1/4a/83/e14a8371f954ca9c153ba39cb4af9b87.jpg",
    color: "from-amber-900/50 to-yellow-700/50"
  },
  {
    title: "Technical Series",
    description: "High-performance titanium for all-day comfort.",
    tag: "Titanium",
    image: "https://i.pinimg.com/736x/a5/7d/0f/a57d0fc8641e83d923f7575f6392f169.jpg",
    color: "from-blue-900/50 to-cyan-900/50"
  }
];

const TESTIMONIALS = [
  {
    quote: "A rare combination of clinical precision and genuine design sensibility. The best glasses I've ever owned.",
    author: "Elena R.",
    role: "Architect"
  },
  {
    quote: "They understood my need for screen comfort immediately. The atmosphere is calm, professional, and incredibly stylish.",
    author: "Marcus T.",
    role: "Software Engineer"
  },
  {
    quote: "Finally, an optic studio that treats eyewear like the accessory it is. Curated, thoughtful, and precise.",
    author: "Sarah L.",
    role: "Creative Director"
  },
  {
    quote: "The eye exam was thorough and the technology used felt lightyears ahead of my previous optometrist.",
    author: "James K.",
    role: "Photographer"
  },
  {
    quote: "I've never received so many compliments on a pair of frames. The styling advice was spot on.",
    author: "Priya M.",
    role: "Designer"
  }
];

const PROCESS_STEPS = [
  { title: "Consultation", desc: "Understanding your vision profile & lifestyle." },
  { title: "Diagnostics", desc: "High-res retinal imaging & digital refraction." },
  { title: "Curation", desc: "Tactile exploration of frames & materials." },
  { title: "Fitting", desc: "Precise adjustment for balance and comfort." }
];

// --- Components ---


const AIChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Welcome to Optic Studio. How can I assist you with your vision needs today?", sender: 'ai' }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, isOpen]);

  // ...existing code...
  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = { id: Date.now(), text: inputValue, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const res = await fetch('https://nicebuilding.app.n8n.cloud/webhook/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: "frontend-user",
          message: userMessage.text
        })
      });

      // Read raw text first (safer). Log body + status for debugging.
      const bodyText = await res.text();
      console.debug('AI API response status:', res.status, 'body:', bodyText);

      let data;
      const contentType = res.headers.get('content-type') || '';

      if (!bodyText) {
        // empty response (204 or similar)
        data = { reply: null };
      } else if (contentType.includes('application/json')) {
        try {
          data = JSON.parse(bodyText);
        } catch (err) {
          console.warn('Failed to parse JSON from AI API, falling back to raw text', err);
          data = { reply: bodyText };
        }
      } else {
        // not JSON — fallback to raw text
        data = { reply: bodyText };
      }

      const aiMessage = {
        id: Date.now() + 1,
        text: data && data.reply ? data.reply : "I apologize, but I'm having trouble connecting to the studio network right now.",
        sender: 'ai'
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: "Connection interrupted. Please try again shortly.",
        sender: 'ai'
      }]);
    } finally {
      setIsLoading(false);
    }
  };
// ...existing code...

  return (
    <div className="fixed bottom-6 right-6 z-[60] font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-20 right-0 w-[350px] h-[500px] bg-[#05070A]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-[#0B0F15]/50 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#8BE3FF] animate-pulse" />
                <span className="text-white font-medium text-sm tracking-wide">Studio Assistant</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/50 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                      msg.sender === 'user' 
                        ? 'bg-[#0B0F15] border border-white/10 text-white rounded-br-none' 
                        : 'bg-[#8BE3FF]/10 border border-[#8BE3FF]/20 text-[#E5E7EB] rounded-bl-none'
                    }`}
                  >
                    {msg.sender === 'ai' && (
                      <div className="flex items-center gap-1 mb-1 text-[#8BE3FF] text-[10px] uppercase tracking-wider font-bold">
                        <Sparkles size={10} /> AI Assistant
                      </div>
                    )}
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              
              {/* Typing Indicator */}
              {isLoading && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-[#8BE3FF]/5 border border-[#8BE3FF]/10 px-4 py-3 rounded-2xl rounded-bl-none flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-[#8BE3FF] rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 bg-[#8BE3FF] rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 bg-[#8BE3FF] rounded-full animate-bounce" />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-4 bg-[#0B0F15]/50 border-t border-white/10">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask about frames, exams..."
                  className="w-full bg-[#05070A] border border-white/10 rounded-full pl-4 pr-12 py-3 text-sm text-white focus:outline-none focus:border-[#8BE3FF]/50 transition-colors placeholder:text-white/20"
                />
                <button
                  type="submit"
                  disabled={isLoading || !inputValue.trim()}
                  className="absolute right-2 p-2 bg-[#8BE3FF] rounded-full text-[#05070A] hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  <Send size={16} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(139,227,255,0.3)] border border-[#8BE3FF]/20 transition-all duration-300 ${
          isOpen ? 'bg-[#0B0F15] text-white' : 'bg-[#8BE3FF] text-[#05070A]'
        }`}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>
    </div>
  );
};

const SectionHeading = ({ children, subtitle, align = "center" }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`mb-16 ${align === "center" ? "text-center" : "text-left"}`}
  >
    {subtitle && (
      <span className="block text-[#8BE3FF] text-xs font-bold tracking-[0.2em] uppercase mb-3">
        {subtitle}
      </span>
    )}
    <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-medium text-[#F9FAFB] tracking-tight leading-tight">
      {children}
    </h2>
  </motion.div>
);

const Button = ({ children, primary = false, onClick, className = "" }) => (
  <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={`
      px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 flex items-center gap-2
      ${primary 
        ? "bg-[#F9FAFB] text-[#05070A] hover:bg-[#8BE3FF]" 
        : "bg-transparent border border-[#1F2933] text-[#F9FAFB] hover:border-[#8BE3FF] hover:text-[#8BE3FF]"}
      ${className}
    `}
  >
    {children}
  </motion.button>
);

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "py-4 bg-[#05070A]/90 backdrop-blur-xl border-b border-white/5 supports-[backdrop-filter]:bg-[#05070A]/60" : "py-6 bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tight text-white flex items-center gap-2 font-display">
            <div className="w-2 h-2 bg-[#8BE3FF] rounded-full" />
            OPTIC STUDIO
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm text-[#9CA3AF] hover:text-white transition-colors tracking-wide font-medium relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-[#8BE3FF] transition-all group-hover:w-full group-hover:left-0" />
              </button>
            ))}
            <Button primary onClick={() => scrollToSection('visit-contact')} className="py-2 px-5 text-xs">
              Book Now
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 z-40 bg-[#05070A] pt-24 px-6 flex flex-col items-center gap-8 overflow-hidden"
          >
            {NAV_ITEMS.map((item) => (
              <motion.button
                key={item.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                onClick={() => scrollToSection(item.id)}
                className="text-2xl font-display text-white"
              >
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// --- Sections ---

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  // Text Reveal Variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      }
    }
  };

  const item = {
    hidden: { y: "100%", opacity: 0 },
    show: { 
      y: "0%", 
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } // Apple-style ease
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-0 overflow-hidden bg-[#05070A]">
      
      {/* Texture Overlay for Luxury Feel */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none z-10 mix-blend-overlay" />

      {/* Abstract Background Elements */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <motion.div style={{ y: y1 }} className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full bg-[#1C3A4A] opacity-20 blur-[120px]" />
        <motion.div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#8BE3FF] opacity-[0.03] blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-20 h-full flex flex-col justify-center pt-20">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7">
            <motion.div 
              variants={container}
              initial="hidden"
              animate="show"
              className="relative"
            >
              {/* Badge */}
              <motion.div variants={item} className="mb-8">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-[#8BE3FF] text-xs font-medium tracking-widest uppercase backdrop-blur-md">
                   <span className="w-1.5 h-1.5 rounded-full bg-[#8BE3FF] animate-pulse"/> 2025 Collection Ready
                </span>
              </motion.div>

              {/* Main Headline - Split for staggered effect */}
              <div className="overflow-hidden">
                <motion.h1 variants={item} className="text-6xl md:text-7xl lg:text-8xl font-display font-medium text-white leading-[1.05] tracking-tight">
                  Sharp vision,
                </motion.h1>
              </div>
              <div className="overflow-hidden mb-8">
                <motion.h1 variants={item} className="text-6xl md:text-7xl lg:text-8xl font-display font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#8BE3FF] via-white to-white/50 leading-[1.05] tracking-tight">
                  sculpted for you.
                </motion.h1>
              </div>

              {/* Subheadline */}
              <div className="overflow-hidden mb-10">
                <motion.p variants={item} className="text-lg md:text-xl text-[#9CA3AF] max-w-lg leading-relaxed font-light">
                  A contemporary optic studio uniting clinical precision with curated eyewear design. Experience vision without compromise.
                </motion.p>
              </div>

              {/* CTAs */}
              <motion.div variants={item} className="flex flex-wrap gap-4">
                <Button primary onClick={() => document.getElementById('visit-contact').scrollIntoView({behavior: 'smooth'})} className="h-14 px-8 text-sm">
                  Book an Eye Exam
                </Button>
                <Button onClick={() => document.getElementById('collections').scrollIntoView({behavior: 'smooth'})} className="h-14 px-8 text-sm group">
                  Explore Frames <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Hero Visual */}
          <div className="lg:col-span-5 relative">
             <motion.div
                initial={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
                className="relative w-full aspect-[3/4] md:aspect-[4/5] rounded-2xl overflow-hidden"
             >
                {/* Glass Frame Effect */}
                <div className="absolute inset-0 border border-white/10 z-20 rounded-2xl" />
                
                <img 
                  src="https://i.pinimg.com/1200x/73/44/7d/73447d6054c3d7f1e5ac81bb262e50c8.jpg" 
                  alt="Editorial eyewear portrait" 
                  className="w-full h-full object-cover opacity-90"
                />
                
                {/* Inner Shadow Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-transparent to-[#05070A]/10 z-10" />

                {/* Floating Glass Card */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2, duration: 0.8 }}
                  className="absolute bottom-8 left-8 right-8 p-6 rounded-xl bg-[#0B0F15]/40 backdrop-blur-xl border border-white/10 z-20 flex items-center justify-between"
                >
                  <div>
                    <div className="text-[10px] text-[#8BE3FF] uppercase tracking-widest font-bold mb-1">Featured</div>
                    <div className="text-white font-display text-lg">Series 04 / Titanium</div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center">
                    <ArrowRight size={18} className="-rotate-45" />
                  </div>
                </motion.div>
             </motion.div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          style={{ opacity }} 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/30">Scroll</span>
          <ChevronDown className="text-white/30 w-4 h-4" />
        </motion.div>
      </div>
    </section>
  );
};

const About = () => (
  <section id="about-studio" className="py-32 bg-[#0B0F15] relative overflow-hidden">
    {/* Decorative background trace */}
    <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#121824] to-transparent opacity-20 pointer-events-none" />

    <div className="container mx-auto px-6 relative z-10">
      <div className="grid lg:grid-cols-12 gap-16 items-center">
        {/* Left Side: Image Composition */}
        <div className="lg:col-span-6 relative">
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="aspect-[4/5] rounded-2xl overflow-hidden relative border border-white/5 z-10"
          >
            <img 
              src="https://i.pinimg.com/1200x/ae/1f/e8/ae1fe86180bd8e342bf13ddbd42420e4.jpg"
              alt="Optic Studio Interior"
              className="w-full h-full object-cover opacity-80 transition-opacity duration-700 hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-transparent to-transparent opacity-60" />
          </motion.div>
          
          {/* Floating Detail Image */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="absolute -bottom-12 -right-8 w-48 md:w-64 aspect-square rounded-xl overflow-hidden border border-white/10 shadow-2xl hidden md:block z-20"
          >
            <img 
              src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=400" 
              alt="Detail shot"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Right Side: Content */}
        <div className="lg:col-span-6 lg:pl-12">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-[1px] w-12 bg-[#8BE3FF]" />
              <span className="text-[#8BE3FF] text-xs font-bold tracking-[0.2em] uppercase">The Philosophy</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-display font-medium text-white leading-tight mb-8">
              Where clinical excellence meets <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8BE3FF] to-white">curated design.</span>
            </h2>
            
            <div className="space-y-6 text-[#9CA3AF] text-lg leading-relaxed mb-10">
              <p>
                We believe that eyewear is the most intimate object you own. It sits on your face, framing how you see the world and how the world sees you.
              </p>
              <p>
                Founded in 2024, our studio moves away from the sterile medical environment, offering instead a space of calm, considered design. We unite board-certified optometry with an independent curation of frames found nowhere else in the city.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-8 py-8 border-t border-white/10">
              {[
                { label: "Years Experience", val: "15+" },
                { label: "Unique Brands", val: "25+" },
                { label: "Happy Clients", val: "2k+" }
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-3xl text-white font-display mb-1">{stat.val}</div>
                  <div className="text-xs text-[#9CA3AF] uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
            
            <Button className="mt-4 group">
              Read Our Story <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

const Services = () => (
  <section id="services" className="py-24 bg-[#05070A] relative">
    <div className="container mx-auto px-6">
      <SectionHeading subtitle="Our Expertise">
        Clinical & Styling Services
      </SectionHeading>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SERVICES.map((service, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -8, backgroundColor: "rgba(18, 24, 36, 1)" }}
            className="p-8 rounded-2xl bg-[#0B0F15] border border-white/5 group cursor-pointer transition-colors"
          >
            <div className="w-12 h-12 rounded-full bg-[#121824] flex items-center justify-center text-[#8BE3FF] mb-6 group-hover:text-white group-hover:bg-[#8BE3FF] transition-colors">
              <service.icon size={24} />
            </div>
            <h3 className="text-xl font-medium text-white mb-3">{service.title}</h3>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Collections = () => (
  <section id="collections" className="py-32 bg-[#05070A] overflow-hidden">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16">
        <div className="max-w-xl">
          <span className="block text-[#8BE3FF] text-xs font-bold tracking-[0.2em] uppercase mb-3">
            Curated Collections
          </span>
          <h2 className="text-4xl font-display text-white leading-tight">
            Independent labels with <br/> architectural silhouettes.
          </h2>
        </div>
        <Button className="mt-6 md:mt-0 group">
          View All Frames <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {COLLECTIONS.map((col, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.02 }}
            className="group relative aspect-[4/5] rounded-xl overflow-hidden bg-[#0B0F15] border border-white/5"
          >
            {/* Real Image Background */}
            <img 
              src={col.image}
              alt={col.title}
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#05070A]/20 to-[#05070A]" />

            <div className="absolute inset-0 p-8 flex flex-col justify-between">
              <div className="self-start">
                <span className="px-3 py-1 text-[10px] font-bold tracking-widest uppercase border border-white/20 bg-black/30 text-white rounded-full backdrop-blur-md">
                  {col.tag}
                </span>
              </div>
              <div>
                <h3 className="text-2xl text-white font-display mb-2">{col.title}</h3>
                <p className="text-sm text-zinc-300">{col.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Experience = () => (
  <section id="experience" className="py-24 bg-[#0B0F15]">
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionHeading align="left" subtitle="The Journey">
            Precision diagnostics, <br /> tactile discovery.
          </SectionHeading>
          <p className="text-[#9CA3AF] mb-12 text-lg">
            We've redesigned the optical experience to be seamless and educational. No rushed exams, no confusing pricing. Just expert care and guidance.
          </p>
          
          <div className="space-y-8 relative">
            {/* Vertical Line */}
            <div className="absolute left-[19px] top-2 bottom-2 w-[1px] bg-gradient-to-b from-[#8BE3FF] to-transparent opacity-30" />
            
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-6 relative z-10"
              >
                <div className="w-10 h-10 rounded-full bg-[#121824] border border-[#8BE3FF]/30 flex items-center justify-center shrink-0 text-[#8BE3FF] font-bold text-sm shadow-[0_0_15px_rgba(139,227,255,0.1)]">
                  {idx + 1}
                </div>
                <div>
                  <h4 className="text-white font-medium text-lg mb-1">{step.title}</h4>
                  <p className="text-sm text-[#9CA3AF]">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Tech/Atmosphere Visual */}
        <div className="bg-[#121824] rounded-2xl overflow-hidden border border-white/5 h-full min-h-[500px] relative group">
            <img 
              src="https://i.pinimg.com/736x/4c/a7/9a/4ca79a3eef1f0bc69eadf348326c757d.jpg" 
              alt="Phoropter Eye Exam"
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121824] via-[#121824]/50 to-transparent" />
            
            <div className="absolute bottom-0 left-0 w-full p-8">
               <div className="w-12 h-12 rounded-full bg-[#8BE3FF]/10 backdrop-blur-md flex items-center justify-center text-[#8BE3FF] mb-4">
                 <ScanEye size={24} />
               </div>
               <h3 className="text-white text-xl font-medium mb-2">Advanced Retinal Imaging</h3>
               <p className="text-[#9CA3AF] max-w-xs text-sm">
                 We map your eye health with micron-level precision using the latest OCT technology.
               </p>
            </div>
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => {
  // Triple the list to ensure smooth looping without gaps on wide screens
  const infiniteTestimonials = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="testimonials" className="py-32 bg-[#05070A] border-t border-white/5 overflow-hidden relative">
      <div className="container mx-auto px-6 mb-16 text-center">
        <span className="text-[#8BE3FF] text-xs font-bold tracking-[0.2em] uppercase mb-3 block">
          Social Proof
        </span>
        <h2 className="text-3xl md:text-4xl font-display font-medium text-[#F9FAFB]">
          Seen through their eyes
        </h2>
      </div>

      {/* Infinite Marquee Container */}
      <div className="relative w-full flex overflow-hidden mask-gradient">
        {/* Left fade mask */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-[#05070A] to-transparent z-10 pointer-events-none" />
        {/* Right fade mask */}
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-[#05070A] to-transparent z-10 pointer-events-none" />

        <motion.div 
          className="flex gap-6 items-stretch"
          animate={{ x: ["0%", "-33.33%"] }}
          transition={{ 
            duration: 30, 
            ease: "linear", 
            repeat: Infinity 
          }}
        >
          {infiniteTestimonials.map((t, i) => (
            <div 
              key={i} 
              className="w-[350px] md:w-[450px] flex-shrink-0 bg-[#0B0F15] p-8 rounded-2xl border border-white/5 hover:border-[#8BE3FF]/30 transition-colors group relative"
            >
              <Quote className="absolute top-6 right-6 text-[#1F2933] group-hover:text-[#8BE3FF]/20 transition-colors" size={40} />
              
              <div className="text-[#8BE3FF] mb-6 flex gap-1">
                {[...Array(5)].map((_, starI) => (
                  <Star key={starI} size={14} fill="#8BE3FF" />
                ))}
              </div>
              
              <p className="text-[#F9FAFB] text-lg leading-relaxed mb-8 font-light">"{t.quote}"</p>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#121824] flex items-center justify-center text-white font-bold text-sm border border-white/10">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{t.author}</div>
                  <div className="text-xs text-[#9CA3AF] uppercase tracking-wide">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formStatus, setFormStatus] = useState('idle'); // idle, submitting, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <section id="visit-contact" className="py-24 bg-[#0B0F15]">
      <div className="container mx-auto px-6">
        <div className="bg-[#121824] rounded-3xl overflow-hidden shadow-2xl border border-white/5">
          <div className="grid lg:grid-cols-2">
            {/* Form Side */}
            <div className="p-10 md:p-16">
              <h2 className="text-3xl font-display text-white mb-2">Visit the Studio</h2>
              <p className="text-[#9CA3AF] mb-8">Book a dedicated session for examination or styling.</p>
              
              {formStatus === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#05070A] border border-[#8BE3FF]/20 rounded-xl p-8 text-center"
                >
                  <CheckCircle2 className="w-16 h-16 text-[#34D399] mx-auto mb-4" />
                  <h3 className="text-white text-xl font-medium mb-2">Request Sent</h3>
                  <p className="text-[#9CA3AF]">We will confirm your appointment via email shortly.</p>
                  <Button className="mx-auto mt-6" onClick={() => setFormStatus('idle')}>Book Another</Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs text-[#9CA3AF] uppercase tracking-wider mb-2">Name</label>
                      <input required type="text" className="w-full bg-[#05070A] border border-[#1F2933] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#8BE3FF] transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs text-[#9CA3AF] uppercase tracking-wider mb-2">Email</label>
                      <input required type="email" className="w-full bg-[#05070A] border border-[#1F2933] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#8BE3FF] transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-[#9CA3AF] uppercase tracking-wider mb-2">Visit Type</label>
                    <select className="w-full bg-[#05070A] border border-[#1F2933] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#8BE3FF] transition-colors appearance-none">
                      <option>Comprehensive Eye Exam</option>
                      <option>Frame Styling & Consultation</option>
                      <option>Contact Lens Fitting</option>
                      <option>Adjustment / Repair</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-[#9CA3AF] uppercase tracking-wider mb-2">Preferred Date</label>
                    <input type="date" className="w-full bg-[#05070A] border border-[#1F2933] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#8BE3FF] transition-colors text-gray-400" />
                  </div>
                  <Button primary className="w-full justify-center py-4 mt-4">
                    {formStatus === 'submitting' ? 'Sending...' : 'Request Appointment'}
                  </Button>
                </form>
              )}
            </div>

            {/* Info Side */}
            <div className="bg-[#05070A] p-10 md:p-16 flex flex-col justify-between border-l border-white/5">
               <div>
                 <h3 className="text-white font-medium text-lg mb-8 flex items-center gap-2">
                   <MapPin size={18} className="text-[#8BE3FF]" /> 
                   Location
                 </h3>
                 <address className="text-[#9CA3AF] not-italic mb-8 leading-loose">
                   Optic Studio<br />
                   1200 Visionary Way, Suite 101<br />
                   Metropolis, NY 10012
                 </address>
                 
                 <h3 className="text-white font-medium text-lg mb-8 flex items-center gap-2">
                   <Clock size={18} className="text-[#8BE3FF]" /> 
                   Hours
                 </h3>
                 <ul className="text-[#9CA3AF] space-y-2 text-sm">
                   <li className="flex justify-between"><span>Mon - Fri</span> <span>10:00 — 19:00</span></li>
                   <li className="flex justify-between"><span>Saturday</span> <span>10:00 — 17:00</span></li>
                   <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
                 </ul>
               </div>

               <div className="mt-12 pt-8 border-t border-white/10">
                  <a href="mailto:hello@opticstudio.com" className="flex items-center gap-3 text-white hover:text-[#8BE3FF] transition-colors mb-4">
                    <Mail size={20} /> hello@opticstudio.com
                  </a>
                  <a href="tel:+15550000000" className="flex items-center gap-3 text-white hover:text-[#8BE3FF] transition-colors">
                    <Phone size={20} /> +1 (555) 000-0000
                  </a>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-[#05070A] border-t border-white/5 pt-16 pb-8 text-center md:text-left">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12">
         <div className="text-2xl font-bold tracking-tight text-white flex items-center gap-2 mb-6 md:mb-0">
            <div className="w-2 h-2 bg-[#8BE3FF] rounded-full" />
            OPTIC STUDIO
         </div>
         <div className="flex gap-8">
            {['Instagram', 'Facebook', 'LinkedIn'].map(social => (
              <a key={social} href="#" className="text-[#9CA3AF] hover:text-white text-sm transition-colors">
                {social}
              </a>
            ))}
         </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 border-t border-white/5 pt-8">
        <p>&copy; 2025 Optic Studio. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-gray-400">Privacy Policy</a>
          <a href="#" className="hover:text-gray-400">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

// --- Main App ---

function MainLayout() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Services />
      <Collections />
      <Experience />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}

// ...existing code...
export default function App() {
  return (
    <Router>
      <Nav />
      
      {/* offset to prevent content hiding under the fixed nav — adjust pt value to match your nav height */}
      <div className="pt-24 bg-[#05070A] min-h-screen">
        <Routes>
          <Route path="/" element={<MainLayout />} />
          <Route path="/products" element={<FramesPage />} />
        </Routes>
        <AIChatWidget />
      </div>
      <Footer />
      
    </Router>
  );
}
// ...existing code...





