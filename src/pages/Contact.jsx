import { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import Button from '../components/ui/Button';
import { BACKEND_URL } from '../utils/api';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', eventType: 'wedding', date: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch(`${BACKEND_URL}/inquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSuccess(true);
        setFormData({ name: '', email: '', phone: '', eventType: 'wedding', date: '', message: '' });
        setTimeout(() => setSuccess(false), 5000);
      } else {
        console.error('Submission failed');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-tarunai-black min-h-screen pt-32 pb-24 relative overflow-hidden">
        {/* Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-tarunai-gold/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 blur-[120px] rounded-full"></div>

        <div className="container mx-auto px-4 md:px-12 relative z-10 max-w-7xl">
            <Motion.div
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="text-center mb-16 md:mb-24"
            >
                <div className="h-[1px] w-12 bg-tarunai-gold mx-auto mb-6"></div>
                <span className="text-tarunai-gold text-xs md:text-sm tracking-[0.4em] uppercase mb-4 block">Let's Connect</span>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-white mb-6 leading-tight">Enquire Now</h1>
            </Motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                
                {/* Form Section */}
                <Motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="bg-white/5 border border-white/10 p-6 md:p-12 rounded-sm relative backdrop-blur-xl shadow-2xl"
                >
                    <h3 className="text-3xl font-light text-white mb-8 border-b border-white/10 pb-6 font-serif italic text-center md:text-left">Start Planning Your Legacy</h3>
                    
                    {success && (
                        <div className="bg-green-500/10 border border-green-500/30 text-green-400 p-4 rounded-sm mb-6 text-sm tracking-wide text-center">
                            Thank you! Your royal inquiry has been received. Our concierge team will contact you shortly.
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2 relative group">
                                <label className="text-[10px] md:text-xs text-white/50 uppercase tracking-widest pl-2 group-focus-within:text-tarunai-gold transition-colors">Full Name</label>
                                <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-tarunai-black/60 border-b border-white/20 px-4 py-3 text-white focus:outline-none focus:border-tarunai-gold transition-colors" />
                            </div>
                            <div className="space-y-2 relative group">
                                <label className="text-[10px] md:text-xs text-white/50 uppercase tracking-widest pl-2 group-focus-within:text-tarunai-gold transition-colors">Email Address</label>
                                <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-tarunai-black/60 border-b border-white/20 px-4 py-3 text-white focus:outline-none focus:border-tarunai-gold transition-colors" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2 relative group">
                                <label className="text-[10px] md:text-xs text-white/50 uppercase tracking-widest pl-2 group-focus-within:text-tarunai-gold transition-colors">Phone Number</label>
                                <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-tarunai-black/60 border-b border-white/20 px-4 py-3 text-white focus:outline-none focus:border-tarunai-gold transition-colors" />
                            </div>
                            <div className="space-y-2 relative group">
                                <label className="text-[10px] md:text-xs text-white/50 uppercase tracking-widest pl-2 group-focus-within:text-tarunai-gold transition-colors">Event Date</label>
                                <input type="date" name="date" value={formData.date} onChange={handleChange} className="w-full bg-tarunai-black/60 border-b border-white/20 px-4 py-3 text-white/80 focus:outline-none focus:border-tarunai-gold transition-colors [color-scheme:dark]" />
                            </div>
                        </div>

                        <div className="space-y-2 relative group">
                            <label className="text-[10px] md:text-xs text-white/50 uppercase tracking-widest pl-2 group-focus-within:text-tarunai-gold transition-colors">Event Type</label>
                            <select name="eventType" value={formData.eventType} onChange={handleChange} className="w-full bg-tarunai-black/60 border-b border-white/20 px-4 py-3 text-white focus:outline-none focus:border-tarunai-gold transition-colors appearance-none md:bg-transparent">
                                <option className="bg-tarunai-black" value="wedding">Wedding / Reception</option>
                                <option className="bg-tarunai-black" value="corporate">Corporate Event</option>
                                <option className="bg-tarunai-black" value="birthday">Birthday Celebration</option>
                                <option className="bg-tarunai-black" value="anniversary">Anniversary</option>
                                <option className="bg-tarunai-black" value="other">Other Event</option>
                            </select>
                        </div>

                        <div className="space-y-2 relative group">
                            <label className="text-[10px] md:text-xs text-white/50 uppercase tracking-widest pl-2 group-focus-within:text-tarunai-gold transition-colors">Additional Details</label>
                            <textarea rows="4" name="message" value={formData.message} onChange={handleChange} className="w-full bg-tarunai-black/60 border border-white/20 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-tarunai-gold transition-colors resize-none" placeholder="Tell us about the estimated guest count, specific requirements, etc."></textarea>
                        </div>

                        <Button type="submit" variant="primary" className="w-full mt-6 py-4" disabled={isSubmitting}>
                            {isSubmitting ? 'Submitting...' : 'Send Inquiry'}
                        </Button>
                    </form>
                </Motion.div>

                {/* Map & Info */}
                <Motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="flex flex-col space-y-8"
                >
                    <div className="h-64 md:h-96 w-full rounded-sm overflow-hidden border border-white/10 filter grayscale-[80%] hover:grayscale-0 transition-all duration-[2s]">
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m2!1s0x39f29937c52d4f53%3A0xce3c2d4c00057404!2sPatna%2C%20Bihar!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            allowFullScreen="" 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Tarunai Plaza Map"
                        ></iframe>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white/5 border border-white/10 p-8 rounded-sm backdrop-blur-md">
                        <div>
                            <h4 className="text-tarunai-gold uppercase tracking-[0.2em] text-[10px] md:text-xs mb-4">Location</h4>
                            <p className="text-white/70 font-light text-sm leading-loose">
                                Tarunai Community Plaza<br/>
                                Executive Enclave, Ashiana Digha Road<br/>
                                Patna, Bihar 800014
                            </p>
                        </div>
                        <div>
                            <h4 className="text-tarunai-gold uppercase tracking-[0.2em] text-[10px] md:text-xs mb-4">Contact</h4>
                            <p className="text-white/70 font-light text-sm leading-loose">
                                T: +91 98765 43210<br/>
                                E: concierge@tarunaiplaza.com<br/>
                                Mon-Sun: 9:00 AM - 8:00 PM
                            </p>
                        </div>
                    </div>
                </Motion.div>
                
            </div>
        </div>
    </div>
  );
};

export default Contact;
