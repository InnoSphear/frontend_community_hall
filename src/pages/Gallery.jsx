import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { BACKEND_URL } from '../utils/api';

import img1 from '../assets/DSC_1836.JPG';
import img2 from '../assets/DSC03966.JPG';
import img3 from '../assets/DSC_1859.JPG';
import img4 from '../assets/DSC03984.JPG';
import img5 from '../assets/DSC_1848.JPG';
import img6 from '../assets/DSC03962.JPG';
import img7 from '../assets/DSC03969.JPG';
import img8 from '../assets/DSC_1866.JPG';

// Mock images if backend is empty
const defaultImages = [
  { _id: 1, title: 'Grand Reception', imageUrl: img1 },
  { _id: 2, title: 'Luxurious Details', imageUrl: img2 },
  { _id: 3, title: 'Mandap Setup', imageUrl: img3 },
  { _id: 4, title: 'Evening Gala', imageUrl: img4 },
  { _id: 5, title: 'Floral Arches', imageUrl: img5 },
  { _id: 6, title: 'Royal Banquet', imageUrl: img6 },
  { _id: 7, title: 'Bespoke Lighting', imageUrl: img7 },
  { _id: 8, title: 'Romantic Ambiance', imageUrl: img8 }
];

const Gallery = () => {
  const { type } = useParams();
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    const fetchImages = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${BACKEND_URL}/gallery${type !== 'all' ? `?category=${type}` : ''}`);
        if (!res.ok) throw new Error('API fetch failed');
        const data = await res.json();
        if (data && data.length > 0) {
          setImages(data);
        } else {
          setImages(defaultImages.map((img, i) => ({
            _id: i,
            imageUrl: img.imageUrl,
            title: `${type !== 'all' && type ? type.charAt(0).toUpperCase() + type.slice(1) : 'Luxury'} Moments ${i + 1}`
          })));
        }
      } catch (err) {
        setImages(defaultImages.map((img, i) => ({
          _id: i,
          imageUrl: img.imageUrl,
          title: `${type !== 'all' && type ? type.charAt(0).toUpperCase() + type.slice(1) : 'Luxury'} Moments ${i + 1}`
        })));
      } finally {
        setLoading(false);
      }
    };
    fetchImages();
  }, [type]);

  const titles = {
    all: 'The Gallery',
    wedding: 'Weddings',
    corporate: 'Corporate Events',
    birthday: 'Birthday Celebrations',
    anniversary: 'Anniversaries'
  };

  return (
    <div className="bg-tarunai-black min-h-screen pt-32 pb-24 relative">
      <div className="container mx-auto px-4 md:px-12 max-w-7xl">
        <Motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1 }}
           className="text-center mb-16"
        >
           <div className="h-[1px] w-12 bg-tarunai-gold mx-auto mb-6"></div>
           <h1 className="text-4xl md:text-5xl lg:text-7xl font-light text-white mb-6 tracking-wide">
             {titles[type] || 'Gallery'}
           </h1>
           <p className="text-tarunai-gold text-xs md:text-sm tracking-[0.4em] uppercase font-light">Visual Excellence</p>
        </Motion.div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
             <div className="w-12 h-12 border-2 border-tarunai-gold border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 no-scrollbar pb-10">
            {images.map((img, i) => (
              <Motion.div
                key={img._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-sm shadow-2xl block"
                onClick={() => setLightbox(img)}
              >
                <div className="absolute inset-0 bg-tarunai-black/0 md:group-hover:bg-tarunai-black/40 transition-colors duration-[1s] z-10 pointer-events-none md:backdrop-blur-none md:group-hover:backdrop-blur-[2px]"></div>
                <img 
                  src={img.imageUrl} 
                  alt={img.title} 
                  className="w-full object-cover transform scale-100 md:group-hover:scale-105 transition-transform duration-[1.5s] ease-out" 
                  loading="lazy"
                />
                <div className="absolute inset-0 border border-white/10 m-3 md:m-4 z-20 pointer-events-none md:scale-95 group-hover:scale-100 transition-transform duration-[1s]"></div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-tarunai-black via-tarunai-black/60 to-transparent p-6 z-20 transform translate-y-2 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-700">
                  <p className="text-white font-serif italic text-xl tracking-wide font-light">{img.title}</p>
                  <p className="text-tarunai-gold text-[10px] uppercase tracking-[0.2em] mt-2 group-hover:opacity-100 opacity-80 md:opacity-0 transition-opacity delay-300">View Full Image</p>
                </div>
              </Motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-12"
            onClick={() => setLightbox(null)}
          >
            <Motion.button 
              className="absolute top-8 right-8 text-white hover:text-tarunai-gold transition-colors z-[60]"
              onClick={() => setLightbox(null)}
              whileHover={{ scale: 1.1 }}
            >
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
            </Motion.button>
            <Motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative max-w-6xl max-h-[90vh] w-full"
              onClick={e => e.stopPropagation()}
            >
               <img src={lightbox.imageUrl} alt={lightbox.title} className="w-full h-full max-h-[90vh] object-contain shadow-2xl" />
               <div className="absolute bottom-0 inset-x-0 p-6 md:p-10 bg-gradient-to-t from-tarunai-black to-transparent">
                 <h3 className="text-3xl text-white font-serif italic text-center drop-shadow-lg">{lightbox.title}</h3>
                 {lightbox.description && <p className="text-white/80 mt-4 text-center max-w-2xl mx-auto font-light leading-relaxed">{lightbox.description}</p>}
               </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
