import React from 'react';
import { Brain, Palette, Library, RefreshCw } from 'lucide-react';

export default function Technology() {
  return (
    <section className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-[#FF8A00] text-sm font-bold tracking-widest uppercase mb-4">Technology</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">The Real Advantage is the System</h2>
          <p className="text-xl text-gray-400 max-w-3xl leading-relaxed">
            There are many AI image generation tools on the market, but those truly applicable to the fashion industry require more than just image capabilities; they need a complete system.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {/* Tech 1 */}
          <div className="bg-[#141414] rounded-3xl p-8 border border-white/5 hover:border-white/10 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-[#FF8A00]/10 flex items-center justify-center mb-6 border border-[#FF8A00]/20">
              <Brain className="w-6 h-6 text-[#FF8A00]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Prompt Engineering</h3>
            <p className="text-[#FF8A00] text-sm font-medium mb-4">Internalized Design Language</p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Deeply encode the professional language of fashion design into the AI system. Drive AI using the designer's own language.
            </p>
          </div>

          {/* Tech 2 */}
          <div className="bg-[#141414] rounded-3xl p-8 border border-white/5 hover:border-white/10 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-[#FF8A00]/10 flex items-center justify-center mb-6 border border-[#FF8A00]/20">
              <Palette className="w-6 h-6 text-[#FF8A00]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Private Fine-tuning</h3>
            <p className="text-[#FF8A00] text-sm font-medium mb-4">Brand Style Consistency</p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Through private fine-tuning of brand historical data, AI learns your brand DNA. Every design carries the brand's unique style imprint.
            </p>
          </div>

          {/* Tech 3 */}
          <div className="bg-[#141414] rounded-3xl p-8 border border-white/5 hover:border-white/10 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-[#FF8A00]/10 flex items-center justify-center mb-6 border border-[#FF8A00]/20">
              <Library className="w-6 h-6 text-[#FF8A00]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Dynamic Knowledge Base</h3>
            <p className="text-[#FF8A00] text-sm font-medium mb-4">Trend · Silhouette · Craft</p>
            <p className="text-gray-400 text-sm leading-relaxed">
              The knowledge base continuously updates global trend data, silhouette specifications, and fabric craft standards to ensure every generation is based on the latest industry information.
            </p>
          </div>

          {/* Tech 4 */}
          <div className="bg-[#141414] rounded-3xl p-8 border border-white/5 hover:border-white/10 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-[#FF8A00]/10 flex items-center justify-center mb-6 border border-[#FF8A00]/20">
              <RefreshCw className="w-6 h-6 text-[#FF8A00]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Closed-loop System</h3>
            <p className="text-[#FF8A00] text-sm font-medium mb-4">One Platform for Everything</p>
            <p className="text-gray-400 text-sm leading-relaxed">
              From trend insights to Tech Pack output, no need to switch between multiple tools. One platform, one process, one set of data.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
