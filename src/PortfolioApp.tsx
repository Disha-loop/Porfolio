import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Video, 
  Image as ImageIcon, 
  Layout, 
  Star, 
  Mail, 
  Instagram, 
  Youtube, 
  Linkedin, 
  Menu, 
  X, 
  ChevronRight,
  ExternalLink,
  CheckCircle2,
  Phone
} from 'lucide-react';

// --- Types ---
interface PortfolioItem {
  id: number;
  title: string;
  category: 'Video Editing' | 'Thumbnail Design';
  image: string;
  videoUrl?: string;
  description: string;
}

// --- Data ---
const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Cinematic Travel Edit",
    category: "Video Editing",
    image: "https://img.youtube.com/vi/pmOPgY78HYs/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/embed/pmOPgY78HYs",
    description: "Professional cinematic travel montage with advanced color grading."
  },
  {
    id: 2,
    title: "Vlog Production",
    category: "Video Editing",
    image: "https://img.youtube.com/vi/8F6DmJPE8Sg/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/embed/8F6DmJPE8Sg",
    description: "High-quality vlog editing with engaging storytelling and smooth transitions."
  },
  {
    id: 3,
    title: "Convocation Day Thumbnail",
    category: "Thumbnail Design",
    image: "https://i.ibb.co/LzV4D1M8/Whats-App-Image-2026-03-14-at-11-56-07-PM-1.jpg",
    description: "Vibrant and celebratory thumbnail designed for a graduation vlog."
  },
  {
    id: 4,
    title: "Creative Video Production",
    category: "Video Editing",
    image: "https://img.youtube.com/vi/U-UIlYu6lMc/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/embed/U-UIlYu6lMc",
    description: "Dynamic video editing showcasing creative visual effects."
  },
  {
    id: 5,
    title: "Placement Success Thumbnail",
    category: "Thumbnail Design",
    image: "https://i.ibb.co/FbRZFQMs/Whats-App-Image-2026-03-14-at-11-55-24-PM.jpg",
    description: "High-impact thumbnail for career and placement related content."
  },
  {
    id: 6,
    title: "Viral Hook Thumbnail",
    category: "Thumbnail Design",
    image: "https://i.ibb.co/PGpgzhVB/Whats-App-Image-2026-03-14-at-11-55-40-PM.jpg",
    description: "Thumbnail designed to maximize viewer retention and click-through rate."
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold tracking-tighter"
        >
          ROHIT<span className="text-accent-cyan">DAS</span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium hover:text-accent-cyan transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-cyan transition-all group-hover:w-full"></span>
            </a>
          ))}
          <button className="bg-accent-blue hover:bg-accent-cyan text-white px-6 py-2 rounded-full text-sm font-semibold transition-all cyan-glow">
            Hire Me
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-bg-card border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium hover:text-accent-cyan"
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-accent-blue text-white px-6 py-3 rounded-xl font-semibold">
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-accent-blue/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent-purple/10 rounded-full blur-3xl animate-pulse delay-700"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-accent-cyan font-semibold tracking-widest uppercase text-sm mb-4 block">Hello I'm</span>
          <h1 className="text-6xl md:text-8xl font-bold leading-tight mb-6">
            ROHIT <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-purple">DAS</span>
          </h1>
          <p className="text-xl text-accent-cyan font-medium mb-6">
            Multimedia Editor | Video Editor | Photo Enhancement Specialist | YouTube Thumbnail Designer
          </p>
          <p className="text-text-gray text-lg mb-8 max-w-lg leading-relaxed">
            I am a proficient multimedia editor specializing in video editing, photo enhancement, and YouTube thumbnail design. With a strong passion for visual storytelling and meticulous attention to detail, I transform concepts into polished and engaging digital content.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#portfolio" className="bg-accent-blue hover:bg-accent-cyan text-white px-8 py-4 rounded-full font-bold transition-all cyan-glow flex items-center gap-2">
              View Portfolio <ChevronRight size={20} />
            </a>
            <a href="#contact" className="border border-white/20 hover:border-accent-cyan px-8 py-4 rounded-full font-bold transition-all">
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl">
            <img 
              src="https://i.ibb.co/tTSQbS4W/Rohit-Das.png" 
              alt="Rohit Das" 
              className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating Elements */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-6 -right-6 bg-bg-card p-4 rounded-2xl border border-white/10 shadow-xl z-20"
          >
            <Video className="text-accent-blue" size={32} />
          </motion.div>
          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            className="absolute -bottom-6 -left-6 bg-bg-card p-4 rounded-2xl border border-white/10 shadow-xl z-20"
          >
            <Layout className="text-accent-cyan" size={32} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  const stats = [
    { label: 'Years Experience', value: '3+' },
    { label: 'Projects Completed', value: '150+' },
    { label: 'Happy Clients', value: '80+' },
  ];

  return (
    <section id="about" className="py-24 bg-bg-card/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-8">About Me</h2>
            <p className="text-lg text-text-gray mb-6 leading-relaxed">
              Rohit Das is a creative multimedia editor with expertise in video production, image enhancement, and thumbnail design for YouTube creators and brands.
            </p>
            <div className="space-y-4 mb-10">
              {[
                'Visual storytelling expert',
                'Meticulous attention to detail',
                'Creative and cinematic editing style',
                'Dedicated to client satisfaction'
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="text-accent-cyan" size={20} />
                  <span className="text-text-white font-medium">{item}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center p-4 bg-bg-card rounded-2xl border border-white/5">
                  <div className="text-3xl font-bold text-accent-blue mb-1">{stat.value}</div>
                  <div className="text-xs text-text-gray uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden aspect-video border border-white/10 shadow-lg">
                <iframe 
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/f1boUwOnWwc" 
                  title="YouTube video player" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  allowFullScreen
                ></iframe>
              </div>
              <div className="rounded-2xl overflow-hidden aspect-video border border-white/10 shadow-lg">
                <iframe 
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/IKNGNeJABiw" 
                  title="YouTube video player" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  allowFullScreen
                ></iframe>
              </div>
            </div>
            <div className="space-y-4 pt-0 sm:pt-8">
              <div className="rounded-2xl overflow-hidden aspect-video border border-white/10 shadow-lg">
                <iframe 
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/PoyaHKfHnCE" 
                  title="YouTube video player" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  allowFullScreen
                ></iframe>
              </div>
              <div className="rounded-2xl overflow-hidden aspect-video border border-white/10 shadow-lg">
                <iframe 
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/g2NZEALGvBU" 
                  title="YouTube video player" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Video size={40} />,
      title: 'Video Editing',
      desc: 'Professional editing for YouTube videos, social media content, and promotional videos with cinematic transitions and sound design.'
    },
    {
      icon: <Layout size={40} />,
      title: 'YouTube Thumbnail Design',
      desc: 'High-click-through thumbnails optimized for YouTube growth, designed to capture attention and drive views.'
    }
  ];

  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">My Services</h2>
          <p className="text-text-gray max-w-2xl mx-auto">I offer specialized multimedia services tailored to content creators and brands looking for high-quality visual impact.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="p-10 bg-bg-card rounded-3xl border border-white/5 hover:border-accent-cyan/50 transition-all group"
            >
              <div className="text-accent-blue group-hover:text-accent-cyan transition-colors mb-6">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-text-gray leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  const categories = ['All', 'Video Editing', 'Thumbnail Design'];
  
  const filteredItems = filter === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-bg-card/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-bold mb-4">Portfolio</h2>
            <p className="text-text-gray">A collection of my best work across various multimedia disciplines.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${filter === cat ? 'bg-accent-blue text-white' : 'bg-bg-card text-text-gray hover:text-white'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(item)}
              >
                <div className="relative overflow-hidden rounded-3xl aspect-[4/3]">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {item.videoUrl && (
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="w-16 h-16 bg-accent-blue/80 rounded-full flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-transform duration-300 backdrop-blur-sm">
                        <Video size={32} />
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                    <span className="text-accent-cyan text-sm font-semibold mb-2">{item.category}</span>
                    <h4 className="text-xl font-bold">{item.title}</h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-bg-dark/95 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-bg-card max-w-4xl w-full rounded-3xl overflow-hidden shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative aspect-video">
                {selectedProject.videoUrl ? (
                  <iframe 
                    className="w-full h-full"
                    src={selectedProject.videoUrl} 
                    title={selectedProject.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    allowFullScreen
                  ></iframe>
                ) : (
                  <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                )}
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 bg-bg-dark/50 rounded-full hover:bg-accent-purple transition-colors z-50"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-accent-cyan font-semibold mb-2 block">{selectedProject.category}</span>
                    <h3 className="text-3xl font-bold">{selectedProject.title}</h3>
                  </div>
                  <button className="flex items-center gap-2 text-accent-blue hover:text-accent-cyan transition-colors">
                    View Live <ExternalLink size={20} />
                  </button>
                </div>
                <p className="text-text-gray text-lg leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-bg-card/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Let's Create Something <span className="text-accent-cyan">Amazing</span></h2>
            <p className="text-text-gray text-lg mb-10 leading-relaxed">
              Have a project in mind? Whether it's a YouTube video, a brand promo, or eye-catching thumbnails, I'm here to help you stand out.
            </p>
            
            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-accent-blue/10 rounded-2xl text-accent-blue">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-text-gray">Email me at</p>
                  <p className="text-lg font-bold">rohitclickography.yt@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="p-4 bg-accent-blue/10 rounded-2xl text-accent-blue">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-text-gray">Call me at</p>
                  <p className="text-lg font-bold">8250726303</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              {[
                { icon: <Youtube />, label: 'YouTube', href: 'https://www.youtube.com/@Roh1tTalks' }
              ].map((social) => (
                <a 
                  key={social.label} 
                  href={social.href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-bg-card rounded-2xl border border-white/5 hover:border-accent-cyan transition-all text-text-gray hover:text-accent-cyan"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-bg-card p-10 rounded-[2.5rem] border border-white/5"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-gray ml-2">Name</label>
                  <input type="text" placeholder="Your Name" className="w-full bg-bg-dark border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-cyan transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-gray ml-2">Email</label>
                  <input type="email" placeholder="Your Email" className="w-full bg-bg-dark border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-cyan transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-gray ml-2">Message</label>
                <textarea rows={5} placeholder="Tell me about your project..." className="w-full bg-bg-dark border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-cyan transition-all resize-none"></textarea>
              </div>
              <button className="w-full bg-accent-blue hover:bg-accent-cyan text-white py-5 rounded-2xl font-bold transition-all cyan-glow">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-2xl font-bold tracking-tighter">
          ROHIT<span className="text-accent-cyan">DAS</span>
        </div>
        
        <div className="flex gap-8 text-sm font-medium text-text-gray">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a>
        </div>

        <div className="text-sm text-text-gray">
          © 2026 Rohit Das | Multimedia Editor
        </div>
      </div>
    </footer>
  );
};

export default function PortfolioApp() {
  return (
    <div className="bg-bg-dark text-text-white min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  );
}
