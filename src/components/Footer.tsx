import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-24">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-[#FF8A00] flex items-center justify-center">
                <div className="w-3 h-3 rounded-sm bg-black/20"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg leading-none mb-1">FasiumAI</span>
                <span className="text-gray-500 text-[10px] font-medium tracking-wider">A JOTO Product</span>
              </div>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              AI-Powered Fashion Design Platform
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="/#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="/#use-cases" className="hover:text-white transition-colors">Use Cases</a></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About JOTO.AI</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Partners</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Join Us</a></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>2025 FasiumAI. All rights reserved.</p>
          <p>Dream the trend. Land the collection.</p>
        </div>
      </div>
    </footer>
  );
}
