import React from 'react';
import { motion } from 'motion/react';

const features = [
  {
    title: "AI Assistant Prompt Design",
    subtitle: "Drive design with natural language",
    description: "No need to learn complex prompt writing; talk to the AI directly using the professional language designers use every day. FasiumAI has built-in fashion industry knowledge and can accurately understand professional descriptions like 'puff sleeve floral midi dress' or 'workwear-style patchwork design,' instantly transforming them into actionable design proposals.",
    bullets: [
      "Built-in fashion industry design language library",
      "Supports mixed language description input",
      "Real-time preview of AI understanding, adjustable at any time"
    ],
    image: "/AI 助手提示设计（1）.png",
    prompt: "..."
  },
  {
    title: "Rapid Design Derivation",
    subtitle: "One inspiration, infinite possibilities",
    description: "Upload any reference image, and the AI automatically generates dozens of style derivation schemes. Adjust silhouettes, change color schemes, or modify pattern density—complete variation work in seconds that used to take designers a whole day, greatly expanding creative boundaries.",
    bullets: [
      "One-click fission of a single design into 20+ variants",
      "Supports multi-dimensional adjustments of color, silhouette, and pattern",
      "Maintains brand style consistency"
    ],
    image: "/快速衍生设计.png",
    prompt: "..."
  },
  {
    title: "Intuitively Experience Your Artboard",
    subtitle: "A design space where what you think is what you see",
    description: "The interactive design artboard lets you drag, combine, and preview all design elements in real-time. Patterns, fabrics, colors, and silhouettes are freely combined on the same canvas, allowing you to intuitively feel the final garment effect and say goodbye to the fragmented feeling of switching between different files and tools.",
    bullets: [
      "Real-time combination preview of patterns + fabrics + silhouettes",
      "Drag-and-drop operation, intuitive user experience",
      "One-click save of inspiration schemes"
    ],
    image: "/直观地感受你的画板（1）.png",
    prompt: "..."
  },
  {
    title: "Quickly Try On Your Garments",
    subtitle: "See real garments before ordering",
    description: "Render design proposals onto virtual models in real-time to view the garment effect from multiple angles. No sampling required, no waiting; see what the design looks like on a real-proportioned mannequin right on the screen, significantly reducing trial-and-error sampling costs.",
    bullets: [
      "Real-time rendering of patterns + silhouettes onto models",
      "Supports multi-angle rotation viewing",
      "One-click switching of fabric textures and lighting effects"
    ],
    image: "/快速试穿你的服装.png",
    prompt: "..."
  },
  {
    title: "Quickly Get Your Three-Views",
    subtitle: "One-click generation of standard technical sketches",
    description: "Automatically generate standard technical sketches of front, back, and side views from design concepts. These comply with industry standards and can be used directly for Tech Pack production and factory communication, saving tedious manual drawing hours.",
    bullets: [
      "Automatically generate front/back/side three-views",
      "Complies with fashion industry standard line drawing specifications",
      "Can be directly imported into Tech Packs"
    ],
    image: "/快速获得你的三视图.png",
    prompt: "..."
  },
  {
    title: "Quickly Get Similar Style Stripe Designs",
    subtitle: "Reference one, get a series",
    description: "Upload reference stripe or pattern designs, and the AI automatically analyzes their style genes to generate a series of similar style variant designs. Whether it's classic stripes, geometric patterns, or abstract textures, you can quickly produce serialized schemes consistent with the original design's tone.",
    bullets: [
      "Intelligently parses style characteristics of reference patterns",
      "Generates serialized patterns with consistent style",
      "Supports adjustment of density, proportion, and color direction"
    ],
    image: "/快速获得近似风格的条纹设计.png",
    prompt: "..."
  },
  {
    title: "Rapid Ad Image Generation",
    subtitle: "Design drafts straight to marketing materials",
    description: "Transform product design drawings into professional-grade advertising images with one click. Automatically synthesize various scene backgrounds and adjust lighting effects—no need to hire photographers or retouchers. Go from design completion to marketing assets in seconds.",
    bullets: [
      "Intelligent synthesis of product images + scene backgrounds",
      "Supports one-click export of multiple ad sizes",
      "Automatically optimizes lighting and color performance"
    ],
    image: "/快速生成广告图.png",
    prompt: "..."
  },
  {
    title: "Get Garment Tech Packs Instantly",
    subtitle: "Confirm design, auto-publish Tech Pack",
    description: "Once the design proposal is confirmed, the system automatically generates a complete standard Tech Pack, covering three-views, line drawing annotations, color parameters, bill of materials, and all other information required for production. Send it directly to the factory to start work, compressing Tech Pack production from hours to minutes.",
    bullets: [
      "Automatically summarizes all design parameters and material specs",
      "Generates industry-standard Tech Packs",
      "Supports exporting to PDF / Excel universal formats"
    ],
    image: "/即刻获得服装打版单（1）.png",
    prompt: "..."
  }
];

export default function CoreFeatures() {
  return (
    <section id="features" className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24">
          <p className="text-[#f97316] text-sm font-bold tracking-widest uppercase mb-4">Core Features</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Full-Link Landing in Seconds</h2>
          <p className="text-xl text-gray-400 max-w-3xl leading-relaxed">
            From material extraction to Tech Pack generation, efficiency is boosted 100x+
          </p>
        </div>

        <div className="space-y-24">
          {features.map((feature, index) => {
            const isEven = index % 2 !== 0; // 0-indexed, so 0 is odd in visual (1st), 1 is even (2nd)
            
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="relative"
              >
                <div className={`grid md:grid-cols-2 gap-12 lg:gap-20 items-center`}>
                  
                  {/* Text Content */}
                  <div className={`order-2 ${isEven ? 'md:order-2' : 'md:order-1'}`}>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#f97316]/10 border border-[#f97316]/20 text-[#f97316] text-xs font-bold mb-6">
                      {feature.subtitle}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">{feature.title}</h3>
                    <p className="text-lg text-gray-400 leading-relaxed mb-8">
                      {feature.description}
                    </p>
                    <ul className="space-y-4">
                      {feature.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-center gap-3 text-gray-300">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#f97316] shrink-0"></div>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Image Content */}
                  <div className={`order-1 ${isEven ? 'md:order-1' : 'md:order-2'}`}>
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#141414] border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.5)] group p-6 md:p-10 flex items-center justify-center">
                      <div className="relative w-full h-full overflow-hidden rounded-lg shadow-2xl">
                        <img 
                          src={feature.image || `https://picsum.photos/seed/fasium-feature-${index}/600/380`}
                          alt={feature.title} 
                          className="w-full h-full object-cover scale-[1.03] brightness-[1.05] transition-all duration-500 group-hover:brightness-110 group-hover:scale-[1.08]"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                        />
                      </div>
                      {/* Subtle overlay removed to make image brighter */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none"></div>
                    </div>
                  </div>
                  
                </div>

                {/* Divider (except for the last item) */}
                {index < features.length - 1 && (
                  <div className="absolute -bottom-12 left-0 right-0 h-[1px] bg-white/5"></div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
