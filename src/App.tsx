/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HeroSection } from './components/sections/HeroSection';
import { MarqueeSection } from './components/sections/MarqueeSection';
import { AboutSection } from './components/sections/AboutSection';
import { CompareSection } from './components/sections/CompareSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { GallerySection } from './components/sections/GallerySection';
import { AnimationsSection } from './components/sections/AnimationsSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { FooterSection } from './components/sections/FooterSection';

export default function App() {
  return (
    <main className="w-full relative overflow-x-clip bg-[#0C0C0C]">
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <CompareSection />
      <ServicesSection />
      <GallerySection />
      <AnimationsSection />
      <ProcessSection />
      <FooterSection />
    </main>
  );
}
