/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  MapPin, 
  Sparkles, 
  Code2, 
  Database, 
  GraduationCap, 
  Briefcase, 
  Cpu, 
  Languages, 
  Heart,
  ExternalLink,
  Star
} from "lucide-react";

const Card = ({ children, className = "", color = "bg-white" }: { children: React.ReactNode, className?: string, color?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`rounded-[2.5rem] p-8 shadow-sm ${color} ${className}`}
  >
    {children}
  </motion.div>
);

const SectionTitle = ({ children, icon: Icon }: { children: React.ReactNode, icon: any }) => (
  <div className="flex items-center gap-3 mb-6">
    <div className="p-2 rounded-xl bg-white/50">
      <Icon className="w-6 h-6 text-indigo-600" />
    </div>
    <h2 className="text-2xl font-display font-bold uppercase tracking-wider">{children}</h2>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen font-sans p-4 md:p-8 lg:p-12 max-w-7xl mx-auto">
      {/* Header */}
      <header className="flex justify-center items-center gap-4 mb-12 relative">
        <motion.div 
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="absolute -top-4 left-1/4 text-purple-400"
        >
          <Star fill="currentColor" size={32} />
        </motion.div>
        <h1 className="text-6xl md:text-8xl font-display font-black text-indigo-900 uppercase tracking-tighter flex items-center gap-4">
          My Portfolio
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <Sparkles className="text-indigo-500 w-12 h-12 md:w-20 md:h-20" />
          </motion.div>
        </h1>
        <motion.div 
          animate={{ rotate: [0, -15, 15, 0] }}
          transition={{ repeat: Infinity, duration: 5 }}
          className="absolute -bottom-4 right-1/4 text-pink-400"
        >
          <Star fill="currentColor" size={24} />
        </motion.div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column - Profile & Intro */}
        <div className="lg:col-span-8 space-y-6">
          <Card color="bg-indigo-50" className="relative overflow-hidden">
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
              <div className="relative">
                <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-8 border-white overflow-hidden shadow-xl bg-white">
                  <img 
                    src="https://picsum.photos/seed/navneet/400/400" 
                    alt="Navneet Kumar" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="absolute -top-4 -right-4 bg-white p-3 rounded-2xl shadow-lg"
                >
                  <span className="text-2xl">👋</span>
                </motion.div>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-5xl font-display font-black text-indigo-900 mb-2">Diksha Kumari Sah</h2>
                <div className="flex items-center justify-center md:justify-start gap-2 text-indigo-600 font-semibold mb-6">
                  <MapPin size={18} />
                  <span>Bengaluru, India</span>
                </div>
                
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-white">
                  <h3 className="text-2xl font-display font-bold text-indigo-900 mb-3 uppercase tracking-wide">Hey There!</h3>
                  <p className="text-lg leading-relaxed text-gray-700">
                    I'm a passionate <span className="font-bold text-indigo-600">Senior Lead Data Engineer</span> currently working at <span className="font-bold text-indigo-600">Sigmoid</span>. 
                    With a strong foundation in both Data Engineering and Web Development, I love building scalable systems and intuitive user interfaces.
                  </p>
                  <p className="mt-4 text-lg leading-relaxed text-gray-700">
                    I've always been driven by curiosity and a love for learning, which reflects in my consistent academic excellence since childhood. 
                    Whether it's optimizing data pipelines or crafting pixel-perfect web apps, I bring a blend of technical rigor and creative problem-solving to every project.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Education */}
            <Card color="bg-purple-100">
              <SectionTitle icon={GraduationCap}>Education</SectionTitle>
              <ul className="space-y-6">
                <li className="relative pl-6 border-l-2 border-purple-300">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-purple-400" />
                  <h4 className="font-bold text-lg">Bachelor of Technology</h4>
                  <p className="text-purple-700">Computer Science & Engineering</p>
                  <p className="text-sm font-semibold mt-1">Academic Excellence Awardee</p>
                </li>
                <li className="relative pl-6 border-l-2 border-purple-300">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-purple-400" />
                  <h4 className="font-bold text-lg">High School</h4>
                  <p className="text-purple-700">Science & Mathematics</p>
                  <p className="text-sm font-semibold mt-1">Top Ranker throughout childhood</p>
                </li>
              </ul>
            </Card>

            {/* Experience */}
            <Card color="bg-indigo-100">
              <SectionTitle icon={Briefcase}>Experience</SectionTitle>
              <ul className="space-y-6">
                <li className="relative pl-6 border-l-2 border-indigo-300">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-indigo-400" />
                  <h4 className="font-bold text-lg">Senior Lead Data Engineer</h4>
                  <p className="text-indigo-700">Sigmoid</p>
                  <p className="text-sm mt-1">Leading complex data initiatives and mentoring teams.</p>
                </li>
                <li className="relative pl-6 border-l-2 border-indigo-300">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-indigo-400" />
                  <h4 className="font-bold text-lg">Full Stack Developer</h4>
                  <p className="text-indigo-700">Web Tech Specialist</p>
                  <p className="text-sm mt-1">Building modern web applications with React & Node.js.</p>
                </li>
              </ul>
            </Card>
          </div>

          {/* Software/Skills */}
          <Card color="bg-blue-50">
            <SectionTitle icon={Cpu}>Tech Stack</SectionTitle>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { name: "Spark", icon: "⚡" },
                { name: "Hadoop", icon: "🐘" },
                { name: "Python", icon: "🐍" },
                { name: "SQL", icon: "📊" },
                { name: "React", icon: "⚛️" },
                { name: "Node.js", icon: "🟢" },
                { name: "TypeScript", icon: "📘" },
                { name: "AWS/GCP", icon: "☁️" },
              ].map((skill) => (
                <div key={skill.name} className="bg-white p-4 rounded-2xl border border-blue-100 flex flex-col items-center gap-2 hover:shadow-md transition-shadow">
                  <span className="text-3xl">{skill.icon}</span>
                  <span className="font-bold text-blue-900">{skill.name}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column - Sidebar Info */}
        <div className="lg:col-span-4 space-y-6">
          {/* Languages */}
          <Card color="bg-pink-100">
            <SectionTitle icon={Languages}>Language</SectionTitle>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-bold">Hindi</span>
                  <span className="text-pink-600">Native</span>
                </div>
                <div className="w-full bg-white rounded-full h-2">
                  <div className="bg-pink-400 h-2 rounded-full w-full" />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-bold">English</span>
                  <span className="text-pink-600">Professional</span>
                </div>
                <div className="w-full bg-white rounded-full h-2">
                  <div className="bg-pink-400 h-2 rounded-full w-[90%]" />
                </div>
              </div>
            </div>
          </Card>

          {/* Contact */}
          <Card color="bg-white" className="border-4 border-indigo-100">
            <SectionTitle icon={Phone}>Contact</SectionTitle>
            <div className="space-y-4">
              <a href="mailto:navneet@sigmoid.com" className="flex items-center gap-4 p-3 rounded-2xl hover:bg-indigo-50 transition-colors group">
                <div className="p-2 rounded-xl bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Mail size={20} />
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs text-gray-500 uppercase font-bold">Email</p>
                  <p className="font-bold truncate">diksha@sigmoid.com</p>
                </div>
              </a>
              <a href="#" className="flex items-center gap-4 p-3 rounded-2xl hover:bg-indigo-50 transition-colors group">
                <div className="p-2 rounded-xl bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Linkedin size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold">LinkedIn</p>
                  <p className="font-bold">diksha-kumari</p>
                </div>
              </a>
              <a href="#" className="flex items-center gap-4 p-3 rounded-2xl hover:bg-indigo-50 transition-colors group">
                <div className="p-2 rounded-xl bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Github size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold">GitHub</p>
                  <p className="font-bold">diksha-dev</p>
                </div>
              </a>
            </div>
            
            <div className="mt-8 p-6 bg-indigo-900 rounded-3xl text-white text-center relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-sm uppercase font-bold tracking-widest mb-2">Scan Me</p>
                <div className="bg-white p-2 rounded-xl inline-block mb-4">
                  <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://navneet.dev" alt="QR Code" className="w-24 h-24" />
                </div>
                <p className="font-display font-bold">LET'S CONNECT!</p>
              </div>
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12" />
            </div>
          </Card>

          {/* Hobbies */}
          <Card color="bg-yellow-50">
            <SectionTitle icon={Heart}>Hobbies</SectionTitle>
            <div className="flex flex-wrap gap-3">
              {["Coding", "Reading", "Traveling", "Music", "Photography"].map(hobby => (
                <span key={hobby} className="px-4 py-2 bg-white rounded-full border border-yellow-200 font-bold text-yellow-800 shadow-sm">
                  {hobby}
                </span>
              ))}
            </div>
            <div className="mt-6 flex justify-center gap-4">
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 10, ease: "linear" }}>
                <div className="w-12 h-12 rounded-full border-4 border-dashed border-yellow-400" />
              </motion.div>
              <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
                <Heart className="text-pink-500 fill-pink-500" size={32} />
              </motion.div>
            </div>
          </Card>
        </div>
      </div>

      <footer className="mt-12 text-center text-gray-500 pb-12">
        <p className="font-bold">© 2026 Diksha Kumari • Senior Lead Data Engineer</p>
        <p className="text-sm mt-2 flex items-center justify-center gap-1">
          Built with <Heart size={14} className="text-pink-500 fill-pink-500" /> and React
        </p>
      </footer>
    </div>
  );
}
