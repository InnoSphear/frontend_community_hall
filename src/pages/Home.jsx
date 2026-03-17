import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion, useScroll, useTransform, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from '../components/ui/Button';

// Internet Image for Hero Banner (Super Luxury Royal Aesthetic)
const heroBg = "https://lh3.googleusercontent.com/p/AF1QipP7ju1fPuPikCmZBdvi6beOmy-rU1idHTohKfkO=s1360-w1360-h1020-rw";

// Local Assets for the Rest
import storytellingImg from '../assets/DSC_1859.JPG';
import grandHallImg from '../assets/DSC03984.JPG';
import royalLawnImg from '../assets/DSC_1848.JPG';
import premiumSuitesImg from '../assets/DSC03966.JPG';
import ctaBg from '../assets/DSC_1862.JPG';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const heroRef = useRef(null);
  const highlightsRef = useRef(null);
  const textRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  
  const heroY = useTransform(smoothProgress, [0, 1], ['0%', '60%']);
  const heroScale = useTransform(smoothProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.3], [1, 0]);

  useEffect(() => {
    // Cinematic Reveal Animation logic
    const ctx = gsap.context(() => {
      // Highlights Section Parallax Cards
      gsap.utils.toArray('.highlight-card').forEach((card) => {
        gsap.fromTo(card, 
          { y: 100, opacity: 0 },
          { 
            y: 0, 
            opacity: 1, 
            duration: 1.5, 
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            }
          }
        );
      });

      // Storytelling text reveal
      gsap.fromTo('.reveal-text',
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.5,
          stagger: 0.2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
          }
        }
      );
      
      // Virtual Tour section floating reveal
      gsap.fromTo('.virtual-tour-card',
        { rotationX: 20, rotationY: 10, y: 150, opacity: 0, scale: 0.8 },
        {
          rotationX: 0, rotationY: 0, y: 0, opacity: 1, scale: 1,
          duration: 2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: '.virtual-tour-section',
            start: "top 75%",
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-tarunai-black max-w-[100vw] overflow-hidden">
      {/* HERO SECTION */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden perspective-[1000px]">
        <Motion.div 
          style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-tarunai-black/40 z-10 backdrop-blur-[1px]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-tarunai-black via-tarunai-black/20 to-tarunai-black/80 z-10 opacity-90"></div>
          <img 
            src={heroBg} 
            alt="Tarunai Luxury Resort and Banquet" 
            className="w-full h-full object-cover object-center origin-bottom"
          />
        </Motion.div>

        <div className="relative z-20 text-center px-6 max-w-6xl mx-auto flex flex-col items-center">
          <Motion.div
            initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 2, delay: 0.6, ease: "easeOut" }}
            className="mb-8"
          >
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent via-tarunai-gold to-transparent mx-auto mb-8"></div>
            <h2 className="text-tarunai-gold text-[10px] md:text-sm tracking-[0.6em] uppercase font-light">
              Welcome to the Epitome of Luxury
            </h2>
          </Motion.div>
          
          <Motion.h1 
            className="text-6xl md:text-8xl lg:text-[8rem] font-bold text-white mb-6 tracking-wide leading-[1.05] drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]"
            initial={{ opacity: 0, y: 50, filter: "blur(20px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 2.2, delay: 1, ease: [0.16, 1, 0.3, 1] }} // custom spring curve
          >
            WHERE <span className="font-light italic font-serif">VISION</span> <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-tarunai-gold via-yellow-100 to-tarunai-gold/60 italic font-serif relative inline-block pb-4 drop-shadow-2xl">
              Becomes Royal
              {/* Animated 3D highlight line */}
              <Motion.span 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2, delay: 2, ease: "circOut" }}
                className="absolute bottom-2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-tarunai-gold to-transparent shadow-[0_0_20px_rgba(212,175,55,0.8)] origin-center"
              ></Motion.span>
            </span> 
            <br />
            <span className="font-light tracking-[0.2em] text-white/90 text-4xl md:text-7xl">LEGACY</span>
          </Motion.h1>

          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1.2 }}
          >
            <Link to="/contact">
              <Button variant="primary" className="mt-8">
                Discover The Venue
              </Button>
            </Link>
          </Motion.div>
        </div>

        {/* Scroll Indicator */}
        <Motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <span className="text-xs text-tarunai-gold tracking-[0.3em] uppercase mb-4">Scroll</span>
          <div className="w-[1px] h-16 bg-white/20 relative overflow-hidden">
            <Motion.div 
              className="absolute top-0 left-0 w-full h-1/2 bg-tarunai-gold"
              animate={{ y: [0, 64] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            />
          </div>
        </Motion.div>
      </section>

      {/* STORYTELLING SECTION */}
      <section className="py-32 px-6 md:px-12 relative z-10 bg-tarunai-black">
        <div className="container mx-auto max-w-6xl">
          <div ref={textRef} className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div>
                <div className="h-[1px] w-8 bg-tarunai-gold/50 mb-4"></div>
                <h3 className="reveal-text text-tarunai-gold text-xs tracking-[0.4em] uppercase">The Tarunai Experience</h3>
              </div>
              <h2 className="reveal-text text-5xl md:text-6xl font-light leading-tight drop-shadow-md">
                An architectural masterpiece designed for your most <span className="text-tarunai-gold italic font-serif text-6xl">magnificent</span> celebrations.
              </h2>
              <p className="reveal-text text-white/70 font-light leading-loose text-lg text-justify">
                Nestled in the heart of Patna, Tarunai Community Plaza brings a breathtaking new standard of opulence. From our sprawling emerald lawns to our crystal-chandelier grand halls, every magnificent inch is meticulously crafted to leave your prestigious guests breathless and talking for generations.
              </p>
              <div className="reveal-text pt-8">
                <Link to="/about">
                  <Button variant="outline" className="text-xs px-10 py-4 tracking-[0.2em] relative overflow-hidden group">
                    <span className="relative z-10 transition-colors group-hover:text-black">Unveil Our Story</span>
                    <div className="absolute inset-0 bg-tarunai-gold transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="relative h-[700px] w-full group overflow-hidden md:ml-12 rounded-sm shadow-2xl">
               <div className="absolute inset-0 bg-tarunai-gold/20 transform rotate-2 scale-105 group-hover:rotate-6 group-hover:scale-110 transition-transform duration-1000 z-0 opacity-50"></div>
               <img 
                 src={storytellingImg} 
                 alt="Elegant Hall Overview" 
                 className="absolute inset-0 w-[calc(100%-2rem)] h-[calc(100%-2rem)] m-4 object-cover transform group-hover:scale-[1.03] transition-transform duration-[1.5s] origin-center z-10 shadow-2xl"
               />
               <div className="absolute inset-0 border border-white/5 m-4 z-20 pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>

      {/* VIRTUAL TOUR 3D PLACEHOLDER ($2M THEME) */}
      <section className="virtual-tour-section py-32 px-6 relative bg-[#030303] overflow-hidden flex flex-col items-center justify-center min-h-[90vh]">
        {/* Abstract 3D Gradients & Orbs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-tarunai-gold/10 blur-[200px] rounded-[100%] pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 blur-[150px] rounded-full pointer-events-none"></div>
        
        <div className="container mx-auto text-center relative z-20 mb-16">
          <h3 className="reveal-text text-tarunai-gold text-xs tracking-[0.6em] uppercase mb-6 font-semibold">Immersive 3D Experience</h3>
          <h2 className="reveal-text text-5xl md:text-7xl font-light font-serif italic mb-6">Virtual Palace Tour</h2>
          <p className="reveal-text text-white/50 tracking-widest uppercase text-sm">Interactive 3D Community Hall - Coming Soon</p>
        </div>

        {/* The 3D Floating Window */}
        <div className="virtual-tour-card relative w-full max-w-6xl aspect-video rounded-xl md:rounded-3xl border border-white/10 overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.8)] perspective-[1200px] group">
          <div className="absolute inset-0 bg-[#0A0A0A] z-0"></div>
          {/* Simulated 3D Plane */}
          <div className="absolute inset-0 transform transition-transform duration-[3s] ease-out group-hover:scale-105 group-hover:rotate-x-[2deg] group-hover:-rotate-y-[2deg] group-hover:translate-y-[-10px] transform-style-3d">
            <div className="absolute inset-0 bg-tarunai-gold/5 blur-[10px]"></div>
            <img 
              src="https://images.unsplash.com/photo-1542314831-c6a4d14ecc8a?q=80&w=2574&auto=format&fit=crop"
              alt="3D Palace Simulation" 
              className="w-full h-full object-cover opacity-40 mix-blend-luminosity will-change-transform"
            />
            {/* Holographic grid lines */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPPHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDIxMiwgMTc1LCA1NSwgMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvc3ZnPg==')] opacity-60 mix-blend-screen scale-150 rotate-x-[60deg] translate-y-1/4 origin-bottom transition-all duration-1000 group-hover:opacity-100"></div>
          </div>
          
          {/* Glass Overlay UI */}
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-tarunai-black/40 backdrop-blur-[2px] opacity-100 group-hover:opacity-0 transition-opacity duration-1000">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 md:w-28 md:h-28 rounded-full border border-tarunai-gold/50 flex items-center justify-center backdrop-blur-md bg-white/5 shadow-[0_0_50px_rgba(212,175,55,0.2)] animate-pulse">
                <svg className="w-8 h-8 md:w-10 md:h-10 text-tarunai-gold ml-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p className="text-tarunai-gold font-light tracking-[0.4em] uppercase mt-8 text-sm drop-shadow-lg">Initialize 3D Engine</p>
            </div>
          </div>

          {/* Luxury Frame Accents */}
          <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-tarunai-gold/40 rounded-tl-xl pointer-events-none"></div>
          <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-tarunai-gold/40 rounded-tr-xl pointer-events-none"></div>
          <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-tarunai-gold/40 rounded-bl-xl pointer-events-none"></div>
          <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-tarunai-gold/40 rounded-br-xl pointer-events-none"></div>
        </div>
      </section>

      {/* HORIZONTAL HIGHLIGHTS */}
      <section ref={highlightsRef} className="py-32 bg-[#050505] relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-tarunai-gold/5 blur-[150px] rounded-full pointer-events-none"></div>
        
        <div className="container mx-auto max-w-7xl px-6 md:px-12 text-center mb-24 relative z-10">
          <h3 className="text-tarunai-gold text-sm tracking-[0.3em] uppercase mb-4">Exclusive Spaces</h3>
          <h2 className="text-4xl md:text-6xl font-light">The Canvas of Dreams</h2>
        </div>

        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative z-10">
            {/* Cards */}
            {[
              {
                title: 'The Grand Hall',
                desc: 'A magnificent pillar-less hall adorned with breathtaking crystal chandeliers, perfect for premium banquets up to 1000 guests.',
                image: grandHallImg
              },
              {
                title: 'The Royal Lawn',
                desc: 'Lush, manicured green spaces offering a breathtaking open-air setting under the stars for the ultimate reception.',
                image: royalLawnImg
              },
              {
                title: 'Premium Suites',
                desc: 'Lavish architectural accommodations designed with immaculate attention to detail for the bride, groom, and VIP guests.',
                image: premiumSuitesImg
              }
            ].map((item) => (
              <div key={item.title} className="highlight-card group relative h-[600px] overflow-hidden cursor-pointer rounded-sm">
                <div className="absolute inset-0 bg-tarunai-black/40 group-hover:bg-tarunai-black/10 transition-colors duration-700 z-10 backdrop-blur-[1px] group-hover:backdrop-blur-none"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-tarunai-black/90 via-tarunai-black/20 to-transparent z-10 opacity-90 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover transform scale-110 group-hover:scale-100 transition-transform duration-[1.5s] ease-out"
                />
                
                <div className="absolute bottom-0 left-0 p-8 z-20 w-full transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="text-2xl font-light mb-3 text-white group-hover:text-tarunai-gold transition-colors duration-300">{item.title}</h4>
                  <p className="text-white/60 font-light text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-48 px-6 md:px-12 relative flex items-center justify-center overflow-hidden">
        {/* Parallax background */}
        <div className="absolute inset-0 z-0 scale-105">
          <img 
            src={ctaBg} 
            alt="CTA Background"
            className="w-full h-full object-cover opacity-30 filter blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-tarunai-black/80 to-[#050505]"></div>
          <div className="absolute inset-0 bg-tarunai-gold/5 backdrop-blur-[2px]"></div>
        </div>

        <div className="relative z-10 text-center max-w-5xl glass-dark p-16 md:p-32 border border-white/5 rounded-2xl shadow-[0_20px_100px_rgba(0,0,0,0.8)] backdrop-blur-3xl overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-tr from-tarunai-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-[2s]"></div>
          
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-tarunai-gold to-transparent mx-auto mb-10"></div>
          <h2 className="text-tarunai-gold text-[10px] tracking-[0.6em] uppercase mb-8 drop-shadow-2xl">Begin Your Journey</h2>
          <p className="text-4xl md:text-7xl font-light leading-[1.1] mb-16 text-white font-serif italic drop-shadow-2xl">Craft an unforgettable legacy.</p>
          <Link to="/contact">
            <Button variant="primary" className="px-16 py-6 text-xs uppercase tracking-widest shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:shadow-[0_0_50px_rgba(212,175,55,0.6)] transition-shadow">
              Schedule a Personal Royal Tour
            </Button>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;