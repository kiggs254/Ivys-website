import React from 'react';
import { CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 py-12 border-t border-slate-900">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-2xl font-display font-bold text-white mb-6">Let's Collaborate</h2>
        <p className="text-slate-400 mb-8 max-w-lg mx-auto">
          Always open to discussing new research opportunities, data projects, and public health initiatives.
        </p>
        <a 
            href={`mailto:${CONTACT_INFO.email}`}
            className="text-primary-400 hover:text-primary-300 font-semibold text-lg"
        >
            {CONTACT_INFO.email}
        </a>
        <div className="mt-12 text-slate-600 text-sm">
          <p>© {new Date().getFullYear()} Ivy Muchibi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;