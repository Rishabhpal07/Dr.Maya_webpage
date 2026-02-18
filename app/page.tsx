'use client'
import AOS from 'aos';
import Header from "./components/Header";
import Hero from "./components/homepage/Hero";
import InfoSection from "./components/homepage/InfoSection";
import { useEffect } from "react";
import 'aos/dist/aos.css'; 
import Specialities from './components/homepage/Specialities';
import SupportSection from './components/homepage/Work';
import HeroSection from './components/homepage/PersonalInfo';
import FaqSection from './components/homepage/FaqSection';
import BackgroundSection from './components/homepage/BackgroundSection';
import CtaSection from './components/homepage/CtaSection';
import Footer from './components/Fotter';

export default function Home() {

  useEffect (() => {
    AOS.init({
    duration: 1500,
     once: true,
    })
    })
  return (
    <div>
      <Header variant='home'/>
     <Hero/>
     <InfoSection/>
     <Specialities/>
     <SupportSection/>
     <HeroSection/>
     <FaqSection/>
     <BackgroundSection/>
     <CtaSection/>
    </div>
  );
}
