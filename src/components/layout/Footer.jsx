import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="border-t border-white/10 bg-black/80 text-white">
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 text-sm leading-relaxed md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.5em] text-tarunai-gold mb-2">Tarunai Community Plaza</p>
        <p className="text-white/70">
          Executive Enclave, Ashiana Digha Road, Patna, Bihar 800014 · +91 98765 43210 · concierge@tarunaiplaza.com
        </p>
      </div>
      <div className="flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.4em]">
        <Link to="/about" className="text-white/60 hover:text-white">About</Link>
        <Link to="/services" className="text-white/60 hover:text-white">Services</Link>
        <Link to="/contact" className="text-white/60 hover:text-white">Contact</Link>
      </div>
    </div>
  </footer>
);

export default Footer;
