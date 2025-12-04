import React, { useState, useEffect } from 'react';
import { Menu, X, Code, Gamepad2, Globe, Cpu, ChevronRight, Mail, MapPin, ArrowRight, Layers, FileText, Zap, Download, Bus, FileType } from 'lucide-react';

const Onnesok = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Handle scroll effects and active section tracking
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Simple observer logic for setting active section
      // Updated section IDs: home, enterprise, interactive, contact
      const sections = ['home', 'enterprise', 'interactive', 'contact'];
      let current = 'home';
      sections.forEach(id => {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top < window.innerHeight / 2) {
          current = id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll handler
  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Use standard scrollIntoView since the section tracking relies on its position
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Enterprise', id: 'enterprise' },
    { name: 'Interactive', id: 'interactive' },
    { name: 'Contact', id: 'contact' },
  ];

  // ShooterX Game Content
  const SHOOTERX_DOWNLOAD_LINK = "https://play.google.com/store/apps/details?id=com.onnesok.shooterx&hl=en";
  const shooterXDescription = "We all want quick entertainment these days, but how is it right and healthy? We sometimes get lost in the endless scrolling of social media. But with ShooterX you'll get a new experience. Not just entertainment here, you can take part in the thrilling adventure of space. ShooterX will take you to a gaming world, where mystery and excitement will always stay with you. Space has always been a mysterious world to us, and ShooterX made that experience a reality through gaming.";

  // Dhaka Bus Route Content
  const DhakaBusRouteInfo = {
    title: "Dhaka Bus Route – Your Complete Offline Bus Navigation App",
    description: "Dhaka Bus Route is a comprehensive offline mobile application designed to help users find bus routes, stops, and directions across Dhaka city without needing an internet connection. The app is built to make public transportation simpler and more accessible for everyone. It lets you search routes by entering your starting and destination locations, view detailed stop lists and explore routes on fully interactive offline maps.",
    highlights: [
      'Route search by “From” and “To” locations',
      'Complete stop lists for every route',
      'Offline map visualization that works without internet',
      'Integration with Google Maps for live directions',
      'View your current location and nearby stops',
      'Fast performance with all data stored locally'
    ],
    ctaText: "COMING SOON TO GOOGLE PLAY",
  };

  // LaTeX Converter Content
  const LatexConverterInfo = {
    title: "LaTeX Converter – Your ultimate Research Buddy",
    description: "Born from the common frustration of academic writing, the LaTeX Converter addresses the critical problem researchers face: manually converting long-form reports or papers written in Word or PDF format into the required structured LaTeX. This tool streamlines the entire submission process, saving countless hours of manual conversion, tag placement, and debugging.",
    highlights: [
      'One-Click Conversion: Instantly transform Word or PDF files into complete, structured LaTeX code.',
      'Integrated Workflow: Edit, compile, and preview the converted LaTeX file directly within the application.',
      'AI Research Assistant: Utilize AI to auto-generate complex elements like equations, data tables, bullet lists, and TikZ graphs.',
      'Smart Efficiency: Designed to simplify the workflow, save time, and make the entire academic documentation process smarter.',
    ],
    status: "Currently in the final testing phase. Windows version coming soon.",
  };

  return (
    // Minimalist, high-contrast style overhaul
    <div className="min-h-screen bg-black text-white font-sans selection:bg-cyan-500 selection:text-black overflow-x-hidden">
      {/* Custom Styles for Animation and Hover Effects */}
      <style>
        {`
            /* Animated Gradient Blobs for Gen Z Aesthetic */
            @keyframes blob-animation-1 {
                0%, 100% { transform: translate(0, 0) scale(1); }
                33% { transform: translate(50px, -30px) scale(1.1); }
                66% { transform: translate(-30px, 20px) scale(0.9); }
            }

            @keyframes blob-animation-2 {
                0%, 100% { transform: translate(0, 0) scale(1.1); }
                33% { transform: translate(-40px, 40px) scale(1); }
                66% { transform: translate(60px, -50px) scale(1.2); }
            }

            .blob-1 {
                animation: blob-animation-1 15s infinite alternate ease-in-out;
            }

            .blob-2 {
                animation: blob-animation-2 18s infinite alternate-reverse ease-in-out;
            }
            
            /* --- NEW: Clearer Animated Grid Overlay --- */
            @keyframes slide-diagonal {
                from { background-position: 0 0; }
                to { background-position: 200px 200px; } /* Determines speed/distance of slide */
            }

            .animated-grid {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                /* Create a cyan grid using transparent background images for a clearer effect */
                background-image: linear-gradient(0deg, transparent 95%, rgba(34, 211, 238, 0.2) 100%), 
                                  linear-gradient(90deg, transparent 95%, rgba(34, 211, 238, 0.2) 100%);
                background-size: 30px 30px; /* Larger cell size */
                animation: slide-diagonal 45s linear infinite; /* Faster and continuous movement */
                opacity: 0.4; /* Significantly increased visibility */
                pointer-events: none;
            }
            
            /* Enterprise Card Hover Effect (Cyan) */
            .card-hover-border {
                position: relative;
                transition: all 0.4s ease-out;
                border: 1px solid #1f2937; /* Base Gray-800 */
            }
            .card-hover-border:hover {
                border-color: rgba(34, 211, 238, 0.4); /* Cyan-400 */
                transform: translateY(-3px) rotateZ(0.5deg); 
                box-shadow: 0 15px 35px rgba(34, 211, 238, 0.2); 
            }
            
            /* Interactive Card Hover Effect (Fuchsia) */
            .interactive-card:hover {
                border-color: rgba(236, 72, 153, 0.6); /* Fuchsia-600 */
                transform: translateY(-5px) rotateZ(-0.5deg); /* Stronger effect for 'fun' */
                box-shadow: 0 15px 40px rgba(236, 72, 153, 0.4);
            }
            
            .content-focus {
                transition: filter 0.5s ease-out;
                filter: drop-shadow(0 0 10px rgba(34, 211, 238, 0.5));
            }
            
            .shooterx-video-placeholder {
                background: linear-gradient(45deg, #1f2937, #000000);
                border: 2px dashed #ec4899; /* Fuchsia dashed border */
                position: relative;
                display: flex;
                align-items: center;
                justify-content: center;
                min-height: 250px;
                color: #ec4899;
                font-style: italic;
                font-size: 1.125rem;
                padding: 2rem;
            }
            
            .bus-app-placeholder {
                background: linear-gradient(135deg, #000000, #1f2937);
                border: 2px dashed #22d3ee; /* Cyan dashed border */
                position: relative;
                display: flex;
                align-items: center;
                justify-content: center;
                min-height: 250px;
                color: #22d3ee;
                font-style: italic;
                font-size: 1.125rem;
                padding: 2rem;
            }
            `}
      </style>

      {/* Navigation - Clean and high-contrast */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-lg border-b border-gray-800 py-4 shadow-2xl' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => scrollToSection('home')}>
            <div className="relative w-8 h-8 flex items-center justify-center bg-transparent border-2 border-cyan-400 transition-all duration-300">
              <Code className="w-5 h-5 text-cyan-400" />
            </div>
            <span className="text-xl font-extrabold tracking-widest text-white">
              ONNE<span className="text-cyan-400">SOK</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                className={`text-sm font-semibold tracking-wider transition-colors duration-300 hover:text-cyan-400 ${activeSection === link.id ? 'text-cyan-400 border-b-2 border-cyan-400 pb-1' : 'text-gray-300'}`}
              >
                {link.name.toUpperCase()}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 bg-white text-black font-extrabold transition-all duration-300 rounded-lg hover:bg-fuchsia-500 hover:text-black text-sm tracking-widest border-2 border-white"
            >
              LET'S GO!
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-8 h-8 text-cyan-400" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-black/95 border-b border-gray-800 py-8 px-6 flex flex-col gap-6 backdrop-blur-xl">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                className="text-xl font-bold text-left hover:text-cyan-400 transition-colors"
              >
                {link.name}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section - Updated text to reflect dual focus and Gen Z graphics */}
      <section id="home" className="relative min-h-screen flex items-center pt-32 pb-24 bg-black overflow-hidden">
        {/* Animated Blobs for Graphics */}
        <div className="absolute top-1/4 left-0 w-64 h-64 md:w-96 md:h-96 bg-cyan-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-30 blob-1 transform -translate-x-1/2"></div>
        <div className="absolute bottom-1/4 right-0 w-64 h-64 md:w-96 md:h-96 bg-fuchsia-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-30 blob-2 transform translate-x-1/2"></div>

        {/* NEW: Animated Grid Overlay - Now much clearer! */}
        <div className="absolute top-0 left-0 w-full h-full animated-grid"></div>

        <div className="container mx-auto px-6 relative z-10 text-center">

          <div className="max-w-4xl mx-auto space-y-10">
            <h1 className="text-6xl md:text-8xl font-extrabold leading-none tracking-tight">
              <span className="text-white">Where Code Meets </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-cyan-400">Chaos</span> <br className="hidden sm:block" />
              <span className="text-white">and Innovation.</span>
            </h1>
            <p className="text-gray-400 text-xl md:text-2xl max-w-2xl mx-auto leading-normal">
              onnesok: The ultimate nexus for robust Enterprise Platforms and groundbreaking Interactive Games. We make serious tech fun.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
              {/* Button updates for better contrast and pop */}
              <button
                onClick={() => scrollToSection('enterprise')}
                className="px-10 py-4 bg-cyan-400 text-black font-extrabold text-lg rounded-xl hover:bg-white transition-all duration-300 border-2 border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.7)] tracking-wider transform hover:scale-[1.02]"
              >
                ENTERPRISE SOLUTIONS
              </button>
              <button
                onClick={() => scrollToSection('interactive')}
                className="px-10 py-4 border-2 border-fuchsia-500 text-white font-semibold text-lg rounded-xl hover:bg-fuchsia-600 hover:border-fuchsia-600 transition-all duration-300 tracking-wider transform hover:scale-[1.02]"
              >
                INTERACTIVE PROJECTS
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Tech Section - Full-width, clean divider */}
      <section className="py-16 bg-zinc-950 border-t border-b border-gray-800">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { num: '50+', label: 'Successful Deployments' },
            { num: '10M+', label: 'API Requests / Day' },
            { num: '10 YRS', label: 'R&D Expertise' },
            { num: '99.9%', label: 'Uptime Reliability' }
          ].map((stat, i) => (
            <div key={i} className="space-y-2">
              <div className="text-6xl font-extrabold text-white mb-1 tracking-tight">{stat.num}</div>
              <div className="text-cyan-400 font-semibold tracking-wider text-sm uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Enterprise Solutions Section (Professional / Cyan Theme) */}
      <section id="enterprise" className="py-24 relative bg-black">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="text-5xl font-extrabold mb-4">
              Enterprise <span className="text-cyan-400">Software</span>
            </h2>
            <p className="text-gray-400 max-w-3xl text-lg mx-auto">
              Our core software division builds resilient, secure, and scalable digital platforms for businesses, research, and urban solutions.
            </p>
          </div>

          <div className="space-y-12">
            {/* --- Featured Dhaka Bus Route App Block --- */}
            <div className="bg-zinc-950 p-8 md:p-12 border-2 border-cyan-600/50 rounded-2xl shadow-2xl shadow-cyan-500/20">
              <div className="grid lg:grid-cols-2 gap-10 items-center">

                {/* App Screenshot Column */}
                <div className="rounded-xl overflow-hidden shadow-2xl order-2 lg:order-1">
                  <img
                    src="/dhaka-bus-route.jpg"
                    alt="Dhaka Bus Route App Screenshot"
                    className="w-full h-auto object-cover rounded-xl"
                  />
                </div>

                {/* Text and CTA Column */}
                <div className="space-y-6 order-1 lg:order-2">
                  <span className="text-xs font-semibold px-3 py-1 bg-gray-800 rounded text-cyan-400 mb-2 inline-block border border-gray-700 uppercase tracking-widest">
                    Urban Transit Solution
                  </span>
                  <h3 className="text-5xl font-extrabold text-white mb-2">
                    {DhakaBusRouteInfo.title}
                  </h3>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    {DhakaBusRouteInfo.description}
                  </p>
                  <ul className="text-gray-400 list-none space-y-2 pt-4">
                    {DhakaBusRouteInfo.highlights.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <ChevronRight className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4">
                    <span
                      className="inline-flex items-center gap-3 px-8 py-3 bg-cyan-500 text-black font-extrabold text-lg rounded-lg transition-all duration-300 tracking-wider uppercase opacity-80 cursor-default"
                    >
                      {DhakaBusRouteInfo.ctaText}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* --- END: Featured Dhaka Bus Route App Block --- */}

            {/* --- NEW: Featured LaTeX Converter Block --- */}
            <div className="bg-zinc-950 p-8 md:p-12 border-2 border-cyan-600/50 rounded-2xl shadow-2xl shadow-cyan-500/20">
              <div className="grid lg:grid-cols-2 gap-10 items-center">

                {/* Text and CTA Column */}
                <div className="space-y-6">
                  <span className="text-xs font-semibold px-3 py-1 bg-gray-800 rounded text-cyan-400 mb-2 inline-block border border-gray-700 uppercase tracking-widest">
                    Academic Productivity
                  </span>
                  <h3 className="text-5xl font-extrabold text-white mb-2">
                    {LatexConverterInfo.title}
                  </h3>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    {LatexConverterInfo.description}
                  </p>
                  <ul className="text-gray-400 list-none space-y-2 pt-4">
                    {LatexConverterInfo.highlights.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <ChevronRight className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4">
                    <p className="text-sm font-bold text-cyan-500 mb-2">{LatexConverterInfo.status}</p>
                    <button
                      className="inline-flex items-center gap-3 px-8 py-3 bg-cyan-500 text-black font-extrabold text-lg rounded-lg transition-all duration-300 tracking-wider uppercase opacity-50 cursor-default"
                    >
                      GET EARLY ACCESS
                    </button>
                  </div>
                </div>

                {/* Screenshot Column */}
                <div className="rounded-xl overflow-hidden shadow-2xl">
                  <img
                    src="/latex-converter.jpg"
                    alt="LaTeX Converter App Screenshot"
                    className="w-full h-auto object-cover rounded-xl"
                  />
                </div>
              </div>
            </div>
            {/* --- END: Featured LaTeX Converter Block --- */}
          </div>

          <div className="grid md:grid-cols-3 gap-8 pt-16">
            {[
              {
                icon: <Layers className="w-8 h-8" />,
                title: 'Platform Engineering',
                desc: 'Building cloud-native, highly available infrastructure, CI/CD pipelines, and secure data layers for maximum velocity.'
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: 'Full-Stack Development',
                desc: 'Scalable backend services (Go, Node.js) and modern front-end experiences (React, TypeScript, Next.js).'
              },
              {
                icon: <Code className="w-8 h-8" />,
                title: 'Custom AI & Automation',
                desc: 'Integrating tailored automation and ML models for operational efficiency and predictive analytics.'
              }
            ].map((service, index) => (
              <div key={index} className="group p-8 bg-zinc-950 card-hover-border rounded-xl transition-all duration-400 hover:bg-zinc-900/70">
                <div className="mb-6 p-3 bg-cyan-400/10 rounded-lg w-fit transition-colors">
                  <div className="text-cyan-400 group-hover:text-white transition-colors">
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-400 mb-6 leading-relaxed text-base">
                  {service.desc}
                </p>
                <a href="#contact" className="inline-flex items-center text-sm font-extrabold text-cyan-400 hover:text-white transition-colors">
                  START DISCUSSION <ChevronRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Media Section (Fun / Fuchsia Theme) */}
      <section id="interactive" className="py-24 bg-zinc-950 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-5xl font-extrabold mb-4 text-center">
              Level Up: <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-pink-400">Interactive Projects</span>
            </h2>
            <p className="text-gray-400 max-w-3xl text-lg mx-auto text-center">
              We design and engineer premium entertainment, high-fidelity simulations, and extended reality (XR) games that push boundaries.
            </p>
          </div>

          {/* Featured ShooterX Game Block */}
          <div className="mb-20 bg-black p-8 md:p-12 border-2 border-fuchsia-600/50 rounded-2xl shadow-2xl shadow-fuchsia-500/20">
            <div className="grid lg:grid-cols-2 gap-10 items-center">

              {/* Text and CTA Column */}
              <div className="space-y-6">
                <h3 className="text-5xl font-extrabold text-white mb-2">
                  ShooterX: <span className="text-fuchsia-400">Space Adventure</span>
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {shooterXDescription}
                </p>
                <a
                  href={SHOOTERX_DOWNLOAD_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-3 bg-fuchsia-500 text-black font-extrabold text-lg rounded-lg hover:bg-fuchsia-600 transition-all duration-300 hover:shadow-[0_0_20px_rgba(236,72,153,0.7)] tracking-wider uppercase transform hover:scale-[1.02]"
                >
                  DOWNLOAD NOW <Download className="w-5 h-5" />
                </a>
                <p className="text-xs text-gray-500 mt-2">Available on Google Play.</p>
              </div>

              {/* Video Column */}
              <div className="rounded-xl overflow-hidden shadow-2xl">
                <video
                  src="/WhatsApp Video 2025-12-04 at 10.32.26 PM.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className="w-full h-auto rounded-xl"
                />
              </div>
            </div>
          </div>


          <div className="grid lg:grid-cols-2 gap-10">
            {[
              {
                title: "E-Sports Platform & Networking",
                tag: "High-Fidelity Entertainment",
                desc: "Full cycle development utilizing Unreal Engine and Unity, focusing on sophisticated physics, networking, and creative direction.",
                icon: <Gamepad2 className="w-6 h-6" />
              },
              {
                title: "Metaverse & Digital Twins",
                tag: "Virtual & Extended Reality",
                desc: "Creating high-fidelity VR/AR environments for industrial training, medical simulations, and immersive data visualization.",
                icon: <Zap className="w-6 h-6" /> // Changed icon for fun
              },
            ].map((solution, idx) => (
              // Reusing the interactive-card styling
              <div key={idx} className="flex flex-col md:flex-row items-stretch p-8 bg-black/70 card-hover-border interactive-card rounded-2xl shadow-xl transition-all duration-500">

                <div className="flex-shrink-0 mb-6 md:mb-0 md:mr-8 flex justify-center items-center">
                  {/* Use Fuchsia/Pink accents for interactive focus */}
                  <div className="w-20 h-20 flex items-center justify-center rounded-full bg-fuchsia-500/10 border-2 border-fuchsia-500/30 content-focus">
                    <div className="text-fuchsia-500">{solution.icon}</div>
                  </div>
                </div>

                <div className="flex-grow">
                  <span className="text-xs font-semibold px-3 py-1 bg-gray-800 rounded text-fuchsia-400 mb-2 inline-block border border-gray-700 uppercase tracking-widest">
                    {solution.tag}
                  </span>
                  <h3 className="text-3xl font-extrabold text-white mb-2">{solution.title}</h3>
                  <p className="text-base text-gray-400 mb-4 leading-relaxed">
                    {solution.desc}
                  </p>
                  <button className="text-sm font-extrabold text-fuchsia-500 flex items-center gap-2 hover:gap-3 transition-all hover:text-white border-b border-transparent hover:border-fuchsia-500 pb-0.5">
                    VIEW PORTFOLIO <FileText className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section - Retained clean form structure */}
      <section id="contact" className="py-24 relative bg-black">
        <div className="container mx-auto px-6 relative z-10">
          <div className="bg-gradient-to-br from-zinc-900 to-black border-2 border-gray-700 rounded-3xl p-8 md:p-16 overflow-hidden relative transition-all duration-500 hover:border-white/20">

            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div className="md:border-r md:border-gray-800 md:pr-12">
                <h2 className="text-5xl font-extrabold mb-4">Discuss Your <span className="text-cyan-400">Vision</span></h2>
                <p className="text-gray-400 mb-10 text-lg max-w-md">
                  Let's schedule a strategic consultation to outline the optimal technical roadmap for your next project.
                </p>

                <div className="space-y-6">
                  <div className="flex items-center gap-4 text-gray-300">
                    <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-fuchsia-500">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 uppercase tracking-widest">General Inquiries</div>
                      <div className="font-semibold text-lg">hello@onnesok.com</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-gray-300">
                    <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-cyan-400">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 uppercase tracking-widest">Location</div>
                      <div className="font-semibold text-lg">Global Operations, Innovation District</div>
                    </div>
                  </div>
                </div>
              </div>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Your Name</label>
                    <input type="text" className="w-full bg-transparent border-b-2 border-gray-700 rounded-none p-2 text-white placeholder-gray-600 focus:border-cyan-400 focus:outline-none transition-colors" placeholder="Full Name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Work Email</label>
                    <input type="email" className="w-full bg-transparent border-b-2 border-gray-700 rounded-none p-2 text-white placeholder-gray-600 focus:border-cyan-400 focus:outline-none transition-colors" placeholder="name@company.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Project Scope</label>
                  <textarea rows="4" className="w-full bg-transparent border-2 border-gray-700 rounded-lg p-4 text-white placeholder-gray-600 focus:border-fuchsia-500 focus:outline-none transition-all" placeholder="Tell us about the project requirements, budget, and timeline..."></textarea>
                </div>
                <button className="w-full bg-white text-black font-extrabold py-4 rounded-lg hover:bg-fuchsia-500 transition-colors duration-300 hover:shadow-[0_0_20px_rgba(236,72,153,0.4)] text-lg tracking-widest uppercase">
                  SUBMIT INQUIRY
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Minimalist and informative */}
      <footer className="border-t border-gray-900 bg-black pt-16 pb-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-10">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Cpu className="w-6 h-6 text-cyan-400" />
              <span className="text-xl font-extrabold tracking-widest text-white">
                ONNE<span className="text-cyan-400">SOK</span>
              </span>
            </div>
            <div className="flex gap-6 text-gray-400 text-sm">
              <a href="#enterprise" onClick={() => scrollToSection('enterprise')} className="hover:text-cyan-400 transition-colors">Enterprise</a>
              <a href="#interactive" onClick={() => scrollToSection('interactive')} className="hover:text-fuchsia-500 transition-colors">Interactive</a>
              <a href="#contact" onClick={() => scrollToSection('contact')} className="hover:text-fuchsia-500 transition-colors">Careers</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Terms & Policy</a>
            </div>
          </div>
          <div className="text-center text-gray-600 text-xs border-t border-gray-900 pt-8">
            &copy; {new Date().getFullYear()} onnesok. All Rights Reserved. Engineered for Performance.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Onnesok;
