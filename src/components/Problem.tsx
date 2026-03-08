import React from 'react';

export default function Problem() {
  return (
    <section className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-[#FF8A00] text-sm font-bold tracking-widest uppercase mb-4">The Problem</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Fashion Design Shouldn't Be This Slow</h2>
          <p className="text-xl text-gray-400 max-w-3xl leading-relaxed">
            In the traditional design process, design teams spend 70% of their time switching tools, organizing assets, and making repetitive revisions. Truly creative design time is scarce.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <div className="bg-[#141414] rounded-3xl p-10 border border-white/5 hover:border-white/10 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-[#FF8A00]/10 flex items-center justify-center mb-8 border border-[#FF8A00]/20">
              <svg className="w-6 h-6 text-[#FF8A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Design Director's Dilemma</h3>
            <p className="text-[#FF8A00] font-medium mb-8">Relying on Experience to Predict the Future</p>
            
            <ul className="space-y-4 mb-10">
              <li className="flex items-start gap-3 text-gray-400">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FF8A00] mt-2 shrink-0"></div>
                <span>Trend data is scattered across dozens of platforms, lacking a unified view</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FF8A00] mt-2 shrink-0"></div>
                <span>Weeks of repeated discussions from trend analysis to direction confirmation</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FF8A00] mt-2 shrink-0"></div>
                <span>Experience-based judgment cannot quantify market potential, leading to low hit rates</span>
              </li>
            </ul>
            
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#FF8A00]/10 border border-[#FF8A00]/20 text-[#FF8A00] text-sm font-medium">
              Result: Slow, Exhausting, Uncertain
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#141414] rounded-3xl p-10 border border-white/5 hover:border-white/10 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-[#FF8A00]/10 flex items-center justify-center mb-8 border border-[#FF8A00]/20">
              <svg className="w-6 h-6 text-[#FF8A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Designer's Dilemma</h3>
            <p className="text-[#FF8A00] font-medium mb-8">Slowed Down by Tools</p>
            
            <ul className="space-y-4 mb-10">
              <li className="flex items-start gap-3 text-gray-400">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FF8A00] mt-2 shrink-0"></div>
                <span>Fragmented workflow: research, execution, and tech packs in different tools</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FF8A00] mt-2 shrink-0"></div>
                <span>Manually creating dozens of variants for one pattern is mechanical and time-consuming</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FF8A00] mt-2 shrink-0"></div>
                <span>Drafts, fabric info, and craft requirements scattered in different files and chats</span>
              </li>
            </ul>
            
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#FF8A00]/10 border border-[#FF8A00]/20 text-[#FF8A00] text-sm font-medium">
              Result: Time spent on manual labor, not design
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
