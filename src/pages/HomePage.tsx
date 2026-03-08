import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Problem from '../components/Problem';
import HowItWorks from '../components/HowItWorks';
import CoreFeatures from '../components/CoreFeatures';
import Technology from '../components/Technology';
import KnowledgeEngine from '../components/KnowledgeEngine';
import UseCases from '../components/UseCases';
import Comparison from '../components/Comparison';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#FF8A00]/30 selection:text-white">
      <Helmet>
        <title>FasiumAI - AI 驱动的时尚设计平台 | 趋势预测与一键生成</title>
        <meta name="description" content="FasiumAI 是领先的 AI 时尚设计平台，提供实时趋势观察、灵感筛选及高保真设计稿一键生成，助力品牌缩短 70% 设计周期。" />
        <meta name="keywords" content="AI时尚设计, 服装设计软件, 趋势预测, 数字化时尚, FasiumAI" />
        <meta property="og:title" content="FasiumAI - AI 驱动的时尚设计平台" />
        <meta property="og:description" content="从观察到选择，只需几步。FasiumAI 将服装设计全流程浓缩为三步：观察趋势、筛选灵感、一键生成。" />
        <meta property="og:type" content="website" />
      </Helmet>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <CoreFeatures />
        <Technology />
        <KnowledgeEngine />
        <UseCases />
        <Comparison />
        <Testimonials />
        <FAQ />
        <Contact />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
