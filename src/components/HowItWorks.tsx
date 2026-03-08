import React from 'react';

export default function HowItWorks() {
  return (
    <section id="product" className="py-24 px-6 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-[#f97316] text-sm font-bold tracking-widest uppercase mb-4">How It Works</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">From Observation to Selection, in Just a Few Steps</h2>
          <p className="text-xl text-[#a3a3a3] max-w-3xl leading-relaxed">
            FasiumAI condenses the entire fashion design process into three steps: Observe Trends, Filter Inspiration, and Generate Instantly. From trend discovery to a production-ready design, it only takes minutes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="bg-[#1a1a1a] rounded-3xl p-10 border border-[#2a2a2a]">
            <div className="w-12 h-12 rounded-full bg-[#f97316] text-white flex items-center justify-center font-bold text-xl mb-8">
              01
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Trend Observation</h3>
            <p className="text-[#f97316] font-medium mb-6">Real-time Trend Pool</p>
            <p className="text-[#9ca3af] leading-relaxed mb-10">
              FasiumAI's trend engine continuously captures global fashion signals—runways, street style, social media, and e-commerce sales data—automatically categorizing and presenting them as interactive trend boards.
            </p>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/5">
              <img 
                src="/趋势观察.png" 
                alt="Trend Observation" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-[#1a1a1a] rounded-3xl p-10 border border-[#2a2a2a]">
            <div className="w-12 h-12 rounded-full bg-[#f97316] text-white flex items-center justify-center font-bold text-xl mb-8">
              02
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Inspiration Filtering</h3>
            <p className="text-[#f97316] font-medium mb-6">Style · Category · Silhouette</p>
            <p className="text-[#9ca3af] leading-relaxed mb-10">
              Precisely filter by style, category, silhouette, and fabric texture through intelligent tags and multi-dimensional filtering to find the inspiration direction that best matches your brand's DNA.
            </p>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/5">
              <img 
                src="/灵感筛选.png" 
                alt="Inspiration Filtering" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-[#1a1a1a] rounded-3xl p-10 border border-[#2a2a2a]">
            <div className="w-12 h-12 rounded-full bg-[#f97316] text-white flex items-center justify-center font-bold text-xl mb-8">
              03
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Hit Generation</h3>
            <p className="text-[#f97316] font-medium mb-6">One-click Output</p>
            <p className="text-[#9ca3af] leading-relaxed mb-10">
              Once a direction is selected, the AI instantly generates a complete design proposal. Not just a vague concept, but a high-fidelity design draft ready for the sampling process.
            </p>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/5">
              <img 
                src="/爆款生成.png" 
                alt="Hit Generation" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
