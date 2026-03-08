import React from 'react';

const testimonials = [
  {
    name: "Sophia Lin",
    role: "Design Director",
    company: "Womenswear Brand under a leading Fast Fashion Group",
    content: "It used to take at least two weeks to produce a complete collection of design drafts, from trend research to three-view completion. Now with FasiumAI, it's done in three days, with three-views and Tech Packs generated simultaneously. Designers can finally focus on true creativity.",
    initial: "S"
  },
  {
    name: "Marcus Chen",
    role: "Print Design Supervisor",
    company: "Fabric R&D Department of a Hong Kong-based Fashion Group",
    content: "The texture derivation feature has completely changed the way we work. From a single print material, AI can provide 30 color and arrangement variants in two minutes—previously a full day's work for a designer. We can now launch 3 more pattern collections every season.",
    initial: "M"
  },
  {
    name: "Kevin Huang",
    role: "Business Director",
    company: "A mid-sized high-end garment factory",
    content: "We do ODM, and our biggest headache was vague client descriptions and repeated revisions. Now with FasiumAI, when a client gives a general direction, we can produce several high-fidelity schemes on the spot along with Tech Packs, nearly doubling our conversion rate.",
    initial: "K"
  },
  {
    name: "Chloe Su",
    role: "Brand Marketing Lead",
    company: "An emerging designer womenswear brand",
    content: "Ad image generation is so practical. Input a product photo, pick a style, and in 60 seconds you get 6 high-end ad photos in different scenes. We use them directly for social media marketing, skipping the entire outdoor shoot process.",
    initial: "C"
  },
  {
    name: "Amélie Zhang",
    role: "Independent Designer",
    company: "Founder of a personal accessible luxury womenswear brand",
    content: "Since using FasiumAI, my individual output truly matches what used to take half a team. The artboard feature makes me feel for the first time that there's no gap between inspiration and execution; whatever I think of, AI presents it immediately.",
    initial: "A"
  },
  {
    name: "Fiona Wang",
    role: "Product Director",
    company: "Product Center of a listed womenswear group",
    content: "The virtual try-on feature helped us cut nearly 40% of our first-round sampling costs. Designers can see the garment effect on the computer and make changes directly, no more sampling three times for a single silhouette.",
    initial: "F"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-[#FF8A00] text-sm font-bold tracking-widest uppercase mb-4">Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">What They Are Saying</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <div 
              key={index} 
              className="bg-[#141414] rounded-3xl p-10 border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col h-full"
            >
              <div className="text-4xl text-[#FF8A00] mb-6 font-serif">"</div>
              <p className="text-lg text-gray-300 leading-relaxed mb-10 flex-grow">
                {item.content}
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-[#FF8A00]/20 flex items-center justify-center text-[#FF8A00] font-bold shrink-0">
                  {item.initial}
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-white truncate">{item.name}</p>
                  <p className="text-sm text-gray-500 truncate">
                    {item.role} <span className="mx-1">·</span> {item.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
