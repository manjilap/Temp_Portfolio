"use client";
import Image from "next/image";

import React, { useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Award, BookOpen, Newspaper, Heart, MapPin, Phone, Camera } from 'lucide-react';

const Portfolio = () => {
  const sectionsRef = useRef([]);

  useEffect(() => {
    const observers = sectionsRef.current.map((section, index) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        },
        { threshold: 0.2 }
      );
      if (section) observer.observe(section);
      return observer;
    });

    return () => observers.forEach(observer => observer.disconnect());
  }, []);

  const projects = [
    {
      title: "Nepal Herau",
      description: "Developing an Augmented Reality tool to promote Nepal's cultural heritage through 3D digital storytelling, capturing historical transformations across decades.",
      tech: ["VPS", "AR", "AI"],
      focus: "Digital storytelling for heritage preservation"
    },
    {
      title: "Autiverse",
      description: "Created a gamified web platform to provide affordable and engaging speech therapy exercises for children with autism.",
      tech: ["React", "JavaScript"],
      focus: "Health/Disability Support"
    },
    {
      title: "CAIR Nepal Research",
      description: "Engineering a 'Multimodal Misinformation Detection' model to identify AI-generated fake news and preserve digital integrity.",
      tech: ["Deep Learning"],
      focus: "Information Integrity",
      period: "April 2025 – Present"
    },
    {
      title: "SafeHome",
      description: "Developed a real-time emergency response app designed to record and transmit live evidence to emergency contacts instantly.",
      tech: ["React", "MongoDB", "WebRTC"],
      focus: "Safety/Security"
    }
  ];

  const awards = [
    { 
      title: "Hult Prize Global Finalist", 
      organization: "Hult Prize Foundation", 
      description: "National Winner and Global Finalist (Top 20 of 15,000 teams) for the $1M Hult Prize with Vayudrishti startup"
    },
    { 
      title: "Seeds for the Future Representative", 
      organization: "Huawei", 
      description: "Selected as a top engineering talent to represent Nepal in a global leadership and ICT program in China",
      link: "https://drive.google.com/file/d/1gpnAc1QQ561cYQq5d8ehW8bvzCWKyWbx/view?usp=sharing"
    }
  ];

  const media = [
    { 
      title: "Featured for AR/AI Cultural Heritage Storytelling", 
      publication: "UNESCO", 
      date: "2025", 
      link: "https://www.unesco.org/en/articles/young-nepali-innovators-are-changing-technology-save-nepals-languages"
    },
    { 
      title: "Featured for ICT Leadership & Huawei China Training", 
      publication: "TechnologyKhabar", 
      date: "2025", 
      link: "https://www.technologykhabar.com/2025/07/02/206627/"
    },
    { 
      title: "Featured for Climate-Tech Social Startup VayuDrishti", 
      publication: "Hult Prize Official", 
      date: "2025", 
      link: "https://www.facebook.com/share/p/1GEsAmqBiP/"
    }
  ];

  const experience = [
    {
      title: "Co-Founder & Lead Strategist",
      company: "Vayudrishti",
      period: "May 2025 – Present",
      description: "Co-founded a social venture mitigating air pollution in urban Nepal. Global Finalist in Hult Prize (Top 20 of 15,000 teams). Empowered 1,500+ students with climate change awareness.",
      link: "https://vayudrishti.com/about"
    },
    {
      title: "Representative from Nepal",
      company: "Seeds for the Future (Huawei)",
      period: "July 2025 – Present",
      description: "Selected to represent Nepal in global leadership and ICT program. Collaborated on technology-driven solutions for UN SDGs.",
      link: "https://drive.google.com/file/d/1gpnAc1QQ561cYQq5d8ehW8bvzCWKyWbx/view?usp=sharing"
    },
    {
      title: "Mentor",
      company: "Women in Engineering (WIE)",
      period: "Nov 2024",
      description: "Led workshops on Cybersecurity and AI, bridging the gender gap in STEM fields through the CyberShikshit Campaign."
    },
    {
      title: "Project Manager",
      company: "Keyclub Of Kathmandu",
      period: "Nov 2022 – Nov 2023",
      description: "Directed infrastructure improvements for underprivileged schools through the 'Upgrading Public Schools' initiative.",
      link: "https://drive.google.com/file/d/1W-BcX4zVpKrpibVPNktKX3b6F-HgP4td/view?usp=sharing"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section 
        ref={el => sectionsRef.current[0] = el}
        className="min-h-screen flex items-center justify-center px-6 scroll-section"
      >
        <div className="max-w-5xl w-full">
          <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Profile Photo Placeholder */}
            <div className="flex-shrink-0">
                <div className="w-64 h-64 relative rounded-full overflow-hidden border-2 border-gray-200">
                <Image
                    src="/profile.jpg"
                    alt="Manjila Pandey"
                    fill
                    className="object-cover"
                    priority/>
                </div>
            </div>
            
            {/* Hero Content */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-6xl md:text-7xl font-light mb-4 text-gray-900">
                Manjila Pandey
              </h1>
              <p className="text-2xl md:text-3xl text-purple-600 font-light mb-6">Aspiring AI Engineer</p>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Building AI solutions for social impact. Co-founder at Vayudrishti. 
                Hult Prize Global Finalist. Passionate about making technology accessible and inclusive.
              </p>
              
              <div className="flex gap-6 justify-center md:justify-start items-center mb-6">
                <a href="https://github.com/manjilap" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-600 transition-colors">
                  <Github size={28} />
                </a>
                <a href="https://linkedin.com/in/manjila-pandey" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-600 transition-colors">
                  <Linkedin size={28} />
                </a>
                <a href="mailto:078bei020.manjila@pcampus.edu.np" className="text-gray-400 hover:text-purple-600 transition-colors">
                  <Mail size={28} />
                </a>
              </div>
              
              <div className="space-y-2 text-gray-500 text-sm">
                <p className="flex items-center justify-center md:justify-start gap-2">
                  <MapPin size={16} />
                  Kathmandu, Nepal
                </p>
                <p className="flex items-center justify-center md:justify-start gap-2">
                  <Phone size={16} />
                  +977 9741713756
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section 
        ref={el => sectionsRef.current[1] = el}
        className="min-h-screen flex items-center px-6 scroll-section bg-gray-50"
      >
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-5xl font-light mb-12 text-gray-900">About Me</h2>
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              I'm currently pursuing my B.E. in Electronics, Communication & Information Engineering at Pulchowk Campus, IOE. 
              My journey in tech is driven by a vision to bridge technology and social impact.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              From developing AR tools for cultural heritage preservation to building IoT systems for air quality monitoring, 
              I believe technology should solve real-world problems and be accessible to everyone. As a co-founder of Vayudrishti 
              and a Hult Prize Global Finalist, I've learned that the most impactful innovations come from understanding communities' needs.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Through mentorship programs, I've empowered over 1,500 students with knowledge about AI, climate change, and cybersecurity. 
              I believe in creating a ripple effect—every person we teach can teach ten more, and that's how we create lasting change.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section 
        ref={el => sectionsRef.current[2] = el}
        className="min-h-screen flex items-center px-6 scroll-section"
      >
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-5xl font-light mb-12 text-gray-900">Experience</h2>
          <div className="space-y-8">
            {experience.map((exp, idx) => (
              <div key={idx} className="border-l-2 border-purple-600 pl-8 pb-8">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                  <div>
                    <h3 className="text-2xl font-light text-gray-900">{exp.title}</h3>
                    <p className="text-lg text-purple-600 font-medium">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-3 mt-2 md:mt-0">
                    <p className="text-sm text-gray-500">{exp.period}</p>
                    {exp.link && (
                      <a href={exp.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-600 transition-colors">
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-gray-700">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section 
        ref={el => sectionsRef.current[3] = el}
        className="min-h-screen flex items-center px-6 scroll-section bg-gray-50"
      >
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-5xl font-light mb-12 text-gray-900">Featured Projects</h2>
          <div className="space-y-8">
            {projects.map((project, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg border border-gray-200 hover:border-purple-600 transition-colors">
                <div className="mb-3">
                  <h3 className="text-2xl font-medium text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-sm text-purple-600 mb-4">{project.focus}</p>
                </div>
                <p className="text-gray-700 mb-4">{project.description}</p>
                <div className="flex gap-2 flex-wrap">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section 
        ref={el => sectionsRef.current[4] = el}
        className="min-h-screen flex items-center px-6 scroll-section"
      >
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-5xl font-light mb-12 text-gray-900">Awards & Recognition</h2>
          <div className="space-y-6">
            {awards.map((award, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg border border-gray-200 hover:border-purple-600 transition-colors">
                <div className="flex items-start gap-4">
                  <Award className="text-purple-600 mt-1 flex-shrink-0" size={24} />
                  <div className="flex-1">
                    <h3 className="text-2xl font-light text-gray-900 mb-2">{award.title}</h3>
                    <p className="text-lg text-purple-600 font-medium mb-3">{award.organization}</p>
                    <p className="text-gray-700">{award.description}</p>
                    {award.link && (
                      <a href={award.link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-purple-600 hover:text-purple-700 text-sm transition-colors">
                        View Certificate <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Section */}
      <section 
        ref={el => sectionsRef.current[5] = el}
        className="min-h-screen flex items-center px-6 scroll-section bg-gray-50"
      >
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-5xl font-light mb-12 text-gray-900">Media Coverage</h2>
          <div className="space-y-6">
            {media.map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg border border-gray-200 hover:border-purple-600 transition-colors">
                <div className="flex items-start gap-4">
                  <Newspaper className="text-purple-600 mt-1 flex-shrink-0" size={24} />
                  <div className="flex-1">
                    <h3 className="text-xl font-medium text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 mb-3">{item.publication} • {item.date}</p>
                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 transition-colors">
                      Read Article <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hobbies Section */}
      <section 
        ref={el => sectionsRef.current[6] = el}
        className="min-h-screen flex items-center px-6 scroll-section"
      >
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-5xl font-light mb-12 text-gray-900">Beyond Engineering</h2>
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <Heart className="text-purple-600 mt-1 flex-shrink-0" size={24} />
              <div>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  When I step away from code and algorithms, you'll find me immersed in the world of words and movement. 
                  I have a deep love for <span className="text-purple-600 font-medium">shayaris and poetry</span>—there's 
                  something magical about capturing complex emotions in just a few carefully chosen words.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  <span className="text-purple-600 font-medium">Dancing</span> is my other passion—it's where logic meets 
                  creativity, where discipline meets freedom. Whether it's traditional Nepali dance or contemporary styles, 
                  movement has taught me that the best performances come when you stop thinking and just feel.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  These creative pursuits remind me that innovation isn't just about technology—it's about understanding 
                  human emotions, cultural narratives, and the stories that connect us all. They make me a better engineer 
                  because they teach me empathy, rhythm, and the importance of pausing to appreciate beauty.
                </p>
              </div>
            </div>

            {/* Photo Gallery Placeholder */}
            <div className="mt-12">
              <h3 className="text-2xl font-light text-gray-900 mb-6">Gallery</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
  "/gallery/dance1.jpg",
  "/gallery/dance2.jpg",
  "/gallery/poetry1.jpg",
  "/gallery/stage.jpg",
].map((src, idx) => (
  <div
    key={idx}
    className="relative aspect-square rounded-lg overflow-hidden border border-gray-200 hover:border-purple-600 transition-colors"
  >
    <Image
      src={src}
      alt={`Gallery image ${idx + 1}`}
      fill
      className="object-cover"
    />
  </div>
))}
              </div>
              <p className="text-center text-sm text-gray-400 mt-4">Upload photos of your hobbies, performances, and moments</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section 
        ref={el => sectionsRef.current[7] = el}
        className="min-h-screen flex items-center px-6 scroll-section bg-gray-50"
      >
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-5xl font-light mb-12 text-gray-900">Get In Touch</h2>
          <div className="space-y-8">
            <p className="text-lg text-gray-700">
              I'm always excited to connect with fellow innovators, discuss new projects, or explore opportunities 
              to collaborate on solutions that create positive social impact.
            </p>
            <div className="space-y-4">
              <p className="text-gray-700 flex items-center gap-3">
                <Mail className="text-purple-600" size={20} />
                <a href="mailto:078bei020.manjila@pcampus.edu.np" className="hover:text-purple-600 transition-colors">
                  078bei020.manjila@pcampus.edu.np
                </a>
              </p>
              <p className="text-gray-700 flex items-center gap-3">
                <Phone className="text-purple-600" size={20} />
                +977 9741713756
              </p>
              <p className="text-gray-700 flex items-center gap-3">
                <MapPin className="text-purple-600" size={20} />
                Kathmandu, Nepal
              </p>
            </div>
            <div className="flex gap-6 pt-6 border-t border-gray-200">
              <a href="https://github.com/manjilap" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-600 transition-colors">
                <Github size={28} />
              </a>
              <a href="https://linkedin.com/in/manjila-pandey" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-600 transition-colors">
                <Linkedin size={28} />
              </a>
              <a href="mailto:078bei020.manjila@pcampus.edu.np" className="text-gray-400 hover:text-purple-600 transition-colors">
                <Mail size={28} />
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Portfolio;