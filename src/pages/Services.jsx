import { Link } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';

import wedImg from '../assets/DSC_1837.JPG';
import corpImg from '../assets/DSC_1856.JPG';
import bdayImg from '../assets/DSC_1845.JPG';
import annImg from '../assets/DSC_1866.JPG';

const services = [
  {
    id: 'wedding',
    title: 'Weddings & Receptions',
    desc: 'Breathtaking mandaps, grand receptions, and enchanting memories to last a lifetime.',
    img: wedImg
  },
  {
    id: 'corporate',
    title: 'Corporate Galas',
    desc: 'Sophisticated spaces for conferences, award nights, and exclusive product launches.',
    img: corpImg
  },
  {
    id: 'birthday',
    title: 'Milestone Birthdays',
    desc: 'Vibrant and versatile venues for celebrating your most important milestones in uncompromised style.',
    img: bdayImg
  },
  {
    id: 'anniversary',
    title: 'Anniversaries',
    desc: 'Intimate settings and romantic ambiance perfectly curated for recounting your beautiful journey.',
    img: annImg
  }
];

const Services = () => {
  return (
    <div className="bg-tarunai-black min-h-screen pt-32 pb-24 relative overflow-hidden">
      
      {/* Dynamic Background Glows */}
      <div className="absolute top-40 left-10 w-[400px] h-[400px] bg-tarunai-gold/5 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-tarunai-gold/5 blur-[120px] rounded-full"></div>

      <div className="container mx-auto px-4 md:px-12 relative z-10 max-w-7xl">
        <Motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-16 md:mb-24"
        >
          <div className="h-[1px] w-12 bg-tarunai-gold mx-auto mb-6"></div>
          <span className="text-tarunai-gold text-xs md:text-sm tracking-[0.4em] uppercase mb-4 block">Celebrations</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-white mb-6 leading-tight">Our Curated Services</h1>
          <p className="text-white/70 font-light max-w-2xl mx-auto text-base md:text-lg">
            Choose your canvas. We design the perfect bespoke ambiance tailored exactly to the grand scale and intimate soul of your event.
          </p>
        </Motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((svc, i) => (
            <Motion.div
              key={svc.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.15, duration: 0.8 }}
            >
              <Link to={`/services/${svc.id}`}>
                <div className="rounded-sm overflow-hidden relative group h-[400px] md:h-[500px] cursor-pointer block shadow-[0_10px_30px_rgba(0,0,0,0.5)] transform md:hover:-translate-y-4 transition-all duration-700">
                  <div className="absolute inset-0 bg-tarunai-black/40 group-hover:bg-tarunai-black/0 transition-colors duration-700 z-10 backdrop-blur-[1px] group-hover:backdrop-blur-none"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-tarunai-black via-tarunai-black/50 to-transparent z-10 opacity-100 group-hover:opacity-90 transition-opacity"></div>
                  
                  <img src={svc.img} alt={svc.title} className="w-full h-full object-cover transform scale-105 group-hover:scale-100 transition-transform duration-[1.5s] ease-out" loading="lazy" />
                  
                  <div className="absolute bottom-0 left-0 p-6 md:p-8 z-20 w-full transform md:translate-y-8 md:group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-2xl md:text-3xl font-light text-white mb-3 group-hover:text-tarunai-gold transition-colors duration-500 font-serif italic">{svc.title}</h3>
                    <p className="text-white/70 text-sm md:opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 leading-relaxed font-light">
                      {svc.desc}
                    </p>
                    <div className="mt-4 md:mt-6 flex items-center justify-between text-tarunai-gold text-xs uppercase tracking-widest md:opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                      <span>Explore Collection</span>
                      <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute inset-0 border border-white/10 z-30 pointer-events-none group-hover:border-tarunai-gold/20 transition-colors duration-500 m-4"></div>
                </div>
              </Link>
            </Motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
