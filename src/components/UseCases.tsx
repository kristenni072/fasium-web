import React from 'react';
import { Zap, Palette, Factory, ShoppingCart } from 'lucide-react';

export default function UseCases() {
  return (
    <section id="use-cases" className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-[#FF8A00] text-sm font-bold tracking-widest uppercase mb-4">Use Cases</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Who Uses FasiumAI?</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Case 1 */}
          <div className="bg-[#141414] rounded-3xl p-10 border border-white/5 hover:border-white/10 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-[#FF8A00]/10 flex items-center justify-center mb-8 border border-[#FF8A00]/20">
              <Zap className="w-6 h-6 text-[#FF8A00]" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Fast Fashion Brands</h3>
            <p className="text-[#FF8A00] font-medium mb-6">Rapid Market Response</p>
            <p className="text-gray-400 leading-relaxed">
              In a weekly new-arrival rhythm, FasiumAI helps fast fashion brands complete the entire process from trend capture to design output in hours, hitting the shelves before competitors.
            </p>
          </div>

          {/* Case 2 */}
          <div className="bg-[#141414] rounded-3xl p-10 border border-white/5 hover:border-white/10 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-[#FF8A00]/10 flex items-center justify-center mb-8 border border-[#FF8A00]/20">
              <Palette className="w-6 h-6 text-[#FF8A00]" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Independent Designer Brands</h3>
            <p className="text-[#FF8A00] font-medium mb-6">Small Team, Big Output</p>
            <p className="text-gray-400 leading-relaxed">
              One designer + FasiumAI can achieve the output that previously required a 5-person team. AI handles repetitive tasks, while designers focus on creative direction.
            </p>
          </div>

          {/* Case 3 */}
          <div className="bg-[#141414] rounded-3xl p-10 border border-white/5 hover:border-white/10 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-[#FF8A00]/10 flex items-center justify-center mb-8 border border-[#FF8A00]/20">
              <Factory className="w-6 h-6 text-[#FF8A00]" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Factories / ODM</h3>
            <p className="text-[#FF8A00] font-medium mb-6">Enhance Proposal Capabilities</p>
            <p className="text-gray-400 leading-relaxed">
              Faced with vague client requirements, FasiumAI can quickly generate multiple design proposals for clients to choose from, complete with Tech Packs, significantly boosting proposal efficiency and conversion rates.
            </p>
          </div>

          {/* Case 4 */}
          <div className="bg-[#141414] rounded-3xl p-10 border border-white/5 hover:border-white/10 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-[#FF8A00]/10 flex items-center justify-center mb-8 border border-[#FF8A00]/20">
              <ShoppingCart className="w-6 h-6 text-[#FF8A00]" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">E-commerce Sellers</h3>
            <p className="text-[#FF8A00] font-medium mb-6">Data-Driven Selection</p>
            <p className="text-gray-400 leading-relaxed">
              Combining hot-selling data from e-commerce platforms and social media trends, FasiumAI helps sellers make more evidence-based selection decisions, reducing inventory risk and improving hit rates.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
