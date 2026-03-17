import { useEffect, useRef } from 'react';
import { motion as Motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import aboutImg1 from '../assets/DSC03966.JPG';
import aboutImg2 from '../assets/DSC03969.JPG';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const textRef = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.stagger-text',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 70%",
          }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-tarunai-black pt-32 min-h-screen relative overflow-hidden text-white">
      {/* Dynamic Background */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-tarunai-gold/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto max-w-5xl px-6 md:px-12 py-20 relative z-10">
        
        <Motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-center mb-24"
        >
          <span className="text-tarunai-gold text-sm tracking-[0.4em] uppercase mb-4 block">Our Heritage</span>
          <h1 className="text-5xl md:text-7xl font-light">Crafting Timeless <span className="text-tarunai-gold italic font-serif leading-none">Experiences</span></h1>
        </Motion.div>

        {/* Content Section */}
        <div ref={textRef} className="space-y-32">
          
          {/* Block 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center border-b border-white/5 pb-32">
            <div className="order-2 md:order-1 pr-0 md:pr-12">
              <h2 className="stagger-text text-4xl md:text-5xl font-light mb-8 leading-tight">Spacious Banquet Hall <span className="text-tarunai-gold font-serif italic">&</span> Lawn</h2>
              <div className="stagger-text h-[1px] w-16 bg-tarunai-gold mb-8"></div>
              <p className="stagger-text text-white/70 font-light leading-loose text-lg mb-6 text-justify">
                From intimate exclusive gatherings to grand celebrations of 1000+ guests, Tarunai Community Plaza offers versatile palatial spaces. 
                Our fully air-conditioned halls boast acoustic superiority and state-of-the-art cinematic lighting that can effortlessly adapt to the 
                mood of your event.
              </p>
            </div>
            <div className="relative h-[700px] order-1 md:order-2 rounded-sm overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-tarunai-black/20 z-10 transition-colors hover:bg-transparent duration-700"></div>
              <img 
                src={aboutImg1} 
                alt="Banquet Setup"
                className="w-full h-full object-cover transform transition-transform duration-[2s] hover:scale-110"
              />
              <div className="absolute inset-0 border border-white/10 m-6 z-20 pointer-events-none"></div>
            </div>
          </div>

          {/* Block 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center pt-16">
            <div className="relative h-[700px] rounded-sm overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-tarunai-black/20 z-10 transition-colors hover:bg-transparent duration-700"></div>
              <img 
                src={aboutImg2} 
                alt="Decor Detail"
                className="w-full h-full object-cover transform transition-transform duration-[2s] hover:scale-110"
              />
              <div className="absolute inset-0 border border-white/10 m-6 z-20 pointer-events-none"></div>
              <div className="absolute bottom-10 -left-10 transform -rotate-90 origin-bottom-left text-tarunai-gold tracking-[0.6em] uppercase text-xs z-30 bg-tarunai-black/80 px-6 py-2 backdrop-blur-md">Exquisite Decor</div>
            </div>
            <div className="pl-0 md:pl-12">
              <h2 className="stagger-text text-4xl md:text-5xl font-light mb-8 leading-tight">Culinary Excellence <span className="text-tarunai-gold font-serif italic">&</span> Arts</h2>
              <div className="stagger-text h-[1px] w-16 bg-tarunai-gold mb-8"></div>
              <p className="stagger-text text-white/70 font-light leading-loose text-lg mb-6 text-justify">
                Culinary excellence is at the beating heart of our service. Our masterful chefs curate bespoke experiential menus spanning 
                global cuisines, tailored meticulously to your palate. Paired with our in-house decor artisans, we weave 
                enchanting themes that turn your magnificent vision into reality.
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default About;
