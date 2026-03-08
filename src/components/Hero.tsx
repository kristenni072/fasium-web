import React from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="pt-48 pb-32 px-6 relative overflow-hidden bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#141414] border border-[#FF8A00]/30 shadow-[0_0_20px_rgba(255,138,0,0.05)] mb-12">
          <div className="w-2 h-2 rounded-full bg-[#FF8A00]"></div>
          <span className="text-[#FF8A00] text-sm font-medium tracking-wide">AI-Powered Fashion Design Platform</span>
        </div>
        
        <h1 className="text-5xl md:text-[64px] font-bold text-white tracking-tight leading-[1.25] mb-10">
          Inspiration on Screen<br />
          Garments on Fabric
        </h1>
        
        <p className="text-xl md:text-[22px] text-[#888888] mb-12">
          Dream on screen. Land on fabric.
        </p>
        
        <p className="text-base md:text-lg text-[#888888] max-w-[800px] mx-auto mb-16 leading-[1.8]">
          FasiumAI is an AI design platform built for fashion brands and design teams. It integrates trend insights, inspiration filtering, pattern generation, silhouette preview, and Tech Pack output into one system, letting designers return to creation itself.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link to="/contact" className="w-full sm:w-[140px] py-3.5 bg-[#FF8A00] hover:bg-[#FF8A00]/90 text-black font-semibold rounded-full transition-all text-base text-center">
            Book Demo
          </Link>
          <Link to="/contact" className="w-full sm:w-[140px] py-3.5 bg-transparent border border-white/15 hover:bg-white/5 text-white font-semibold rounded-full transition-all text-base text-center">
            Request Trial
          </Link>
        </div>
      </div>
    </section>
  );
}
