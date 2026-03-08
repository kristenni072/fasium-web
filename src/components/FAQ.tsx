import React, { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What size teams is FasiumAI suitable for?",
      answer: "FasiumAI is suitable for fashion design teams of all sizes. Whether you are a fast fashion brand needing rapid market response, an independent designer brand seeking high output with a small team, or a factory/ODM needing to enhance proposal capabilities, you can benefit from it."
    },
    {
      question: "Will AI-generated designs clash with others?",
      answer: "No. FasiumAI supports private fine-tuning. By learning your brand's historical data, the AI will master your brand's unique DNA and generate exclusive designs that match your brand style."
    },
    {
      question: "Do I need to learn prompt engineering?",
      answer: "No. We have deeply encoded the professional language of fashion design into the AI system. You only need to use the language designers use daily to drive the AI, without learning complex prompt engineering."
    },
    {
      question: "Can the generated Tech Packs be used directly by factories?",
      answer: "Yes. The automatically generated Tech Packs include pattern files, color parameters, silhouette dimensions, craft instructions, and all other information required for production in a standard format, ready for factory production."
    },
    {
      question: "What categories are supported?",
      answer: "Currently, we support mainstream clothing categories such as womenswear, menswear, and childrenswear, covering common styles like T-shirts, hoodies, dresses, and outerwear. The knowledge base is continuously updated."
    },
    {
      question: "How is data security guaranteed?",
      answer: "We use enterprise-grade encryption technology to protect your data security. Your private data is only used for model fine-tuning for your own account and will never be used to train public models or leaked to third parties."
    }
  ];

  return (
    <section className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto">
        <div className="mb-16">
          <p className="text-[#FF8A00] text-sm font-bold tracking-widest uppercase mb-4">FAQ</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border-b border-white/10 pb-4"
            >
              <button 
                className="w-full flex items-center justify-between py-4 text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-lg font-medium text-white">{faq.question}</span>
                <span className={`text-gray-500 transition-transform duration-200 ${openIndex === index ? 'rotate-180' : ''}`}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-40 opacity-100 mb-4' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-gray-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
