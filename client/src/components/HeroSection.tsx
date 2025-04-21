import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import ThreeCanvas from './ThreeCanvas';
import { ArrowDown, FileDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section 
      id="home" 
      ref={sectionRef} 
      className="min-h-screen relative flex flex-col justify-center items-center overflow-hidden"
    >
      {/* 3D Canvas Background */}
      <ThreeCanvas />
      
      <div className="container mx-auto px-6 py-24 pt-32 md:pt-0 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <motion.div 
            className="md:w-1/2 text-center md:text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-4">
              <span className="relative">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-violet-500 dark:from-primary dark:to-violet-400">
                  Hi, I'm <span className="relative inline-block">
                    Rakesh
                    <motion.span 
                      className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-primary to-violet-500"
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 0.8, delay: 1 }}
                    />
                  </span>
                </span>
                <div className="absolute -z-10 top-0 left-0 w-full h-full opacity-10 blur-sm bg-gradient-to-r from-primary to-violet-500"></div>
              </span>
            </h1>
            <h2 className="text-xl md:text-2xl font-medium text-slate-700 dark:text-slate-300 mb-6">
              Software Engineer & Full-Stack Developer
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg max-w-xl">
              I build exceptional digital experiences with modern technologies.
              Focused on creating elegant, efficient, and user-friendly applications.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
                asChild
              >
                <a href="#projects">View My Work</a>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-primary text-primary hover:bg-primary/10 transition transform hover:-translate-y-1"
                asChild
              >
                <a href="#contact">Contact Me</a>
              </Button>
              <Button 
                size="lg" 
                variant="secondary" 
                className="shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
                asChild
              >
                <a href="/assets/rakesh_resume.pdf" download="rakesh_resume.pdf">
                  <FileDown className="mr-2 h-4 w-4" /> Download Resume
                </a>
              </Button>
            </div>
          </motion.div>
          
          {/* 3D Avatar Container */}
          <motion.div 
            className="md:w-1/2 mt-16 md:mt-0 flex justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 animate-float">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-primary/40 to-violet-500/40 absolute"></div>
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-56 h-56 md:w-72 md:h-72 rounded-full glass shadow-2xl flex items-center justify-center overflow-hidden">
                  {/* 3D SVG for Rakesh */}
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-violet-500/20 flex items-center justify-center relative group perspective-[1000px]">
                    <div className="absolute w-full h-full transform-style-preserve-3d group-hover:rotate-y-12 group-hover:rotate-x-12 transition-transform duration-500">
                      {/* 3D layered SVG */}
                      <svg className="w-full h-full absolute top-0 left-0 z-10 drop-shadow-[0_0_8px_rgba(var(--primary-rgb),0.5)]" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                        <text x="50" y="55" fontSize="45" fontWeight="bold" fontFamily="serif" dominantBaseline="middle" textAnchor="middle" fill="currentColor">R</text>
                        <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1" className="opacity-60" />
                        <path d="M 50,10 A 40,40 0 0 1 90,50" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-80" />
                        <path d="M 90,50 A 40,40 0 0 1 50,90" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-80" />
                        <path d="M 50,90 A 40,40 0 0 1 10,50" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-80" />
                        <path d="M 10,50 A 40,40 0 0 1 50,10" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-80" />
                      </svg>
                      
                      {/* Background layers for 3D effect - creating depth */}
                      <svg className="w-full h-full absolute top-1 left-1 z-0 text-primary/30" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                        <text x="50" y="55" fontSize="45" fontWeight="bold" fontFamily="serif" dominantBaseline="middle" textAnchor="middle" fill="currentColor">R</text>
                      </svg>
                      
                      <svg className="w-full h-full absolute top-2 left-2 z-0 text-primary/20" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                        <text x="50" y="55" fontSize="45" fontWeight="bold" fontFamily="serif" dominantBaseline="middle" textAnchor="middle" fill="currentColor">R</text>
                      </svg>
                      
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-primary/10 z-5"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Tech particles orbiting */}
              <motion.div 
                className="absolute top-0 left-1/4 w-10 h-10 rounded-full glass flex items-center justify-center"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                <svg className="w-6 h-6 text-primary" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 16.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5.67-1.5 1.5-1.5zM10.5 12c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5-.67-1.5-1.5-1.5-1.5.67-1.5 1.5zm0-6c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5-.67-1.5-1.5-1.5-1.5.67-1.5 1.5z"/>
                </svg>
              </motion.div>
              
              <motion.div 
                className="absolute bottom-8 right-0 w-12 h-12 rounded-full glass flex items-center justify-center"
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <svg className="w-8 h-8 text-primary" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </motion.div>
              
              <motion.div 
                className="absolute top-1/3 -right-4 w-8 h-8 rounded-full glass flex items-center justify-center"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
              >
                <svg className="w-5 h-5 text-primary" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 2h16a2 2 0 012 2v16a2 2 0 01-2 2H4a2 2 0 01-2-2V4a2 2 0 012-2zm11.414 10l2.293-2.293a1 1 0 00-1.414-1.414L14 10.586l-2.293-2.293a1 1 0 10-1.414 1.414L12.586 12l-2.293 2.293a1 1 0 101.414 1.414L14 13.414l2.293 2.293a1 1 0 001.414-1.414L15.414 12z"/>
                </svg>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <ArrowDown className="h-6 w-6 text-primary" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
