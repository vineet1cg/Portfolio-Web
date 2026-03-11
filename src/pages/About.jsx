import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const About = () => {
    return (
        <main className="flex-1 max-w-5xl mx-auto w-full px-4 md:px-8 py-8 animate-in fade-in duration-500">
            <h1 className="text-4xl font-bold font-mono text-ctp-text mb-10 tracking-tight">About Me</h1>
            
            <section className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
                {/* Avatar */}
                <div className="md:col-span-4 h-96 bg-ctp-crust rounded-xl overflow-hidden border-2 border-ctp-surface0 shadow-lg relative group">
                    <img 
                        src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=600&auto=format&fit=crop" 
                        alt="Profile Placeholder" 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter grayscale group-hover:grayscale-0"
                    />
                </div>

                {/* Bio text */}
                <div className="md:col-span-8 flex flex-col space-y-6 text-[15px] leading-relaxed text-ctp-subtext0 font-mono">
                    <p>
                        Hey! I'm <span className="text-ctp-text">Vineet Prajapati</span> (<a href="https://github.com/vineet1cg" target="_blank" rel="noreferrer" className="text-ctp-peach border-b border-ctp-peach/30 hover:border-ctp-peach border-dashed transition-colors">@vineet1cg</a>) — a passionate <strong>MERN Stack Developer</strong> from India. I enjoy building scalable backend systems and clean frontend experiences.
                    </p>
                    <p>
                        I love working at the intersection of <strong>development, DevOps, and cloud infrastructure</strong>, constantly improving performance, architecture, and deployment workflows. Some of my notable work includes the <a href="https://github.com/vineet1cg/Banking-Backend" target="_blank" rel="noreferrer" className="text-ctp-peach border-b border-ctp-peach/30 hover:border-ctp-peach border-dashed transition-colors">Banking Backend System</a>, a robust RESTful API simulating real-world financial operations.
                    </p>
                    <p>
                        Currently, I'm diving deeper into Advanced Node.js & System Design. Outside of software, I enjoy playing Chess (strategy everywhere!) and exploring Cloud Systems & DevOps. Feel free to <a href="mailto:vineet.prajapati.cg@gmail.com" className="text-ctp-peach border-b border-ctp-peach/30 hover:border-ctp-peach border-dashed transition-colors">shoot me an email</a> if you'd like to chat.
                    </p>
                    
                    <div className="flex items-center space-x-6 pt-4 text-ctp-text">
                        <a href="https://github.com/vineet1cg" target="_blank" rel="noreferrer" className="flex items-center space-x-2 hover:text-ctp-peach transition-colors">
                            <Github size={16} /> <span>GitHub</span> <span className="text-ctp-surface2">*</span>
                        </a>
                        <a href="https://www.linkedin.com/in/vineet-prajapati-680a0b394/" target="_blank" rel="noreferrer" className="flex items-center space-x-2 hover:text-ctp-peach transition-colors">
                            <Linkedin size={16} /> <span>LinkedIn</span> <span className="text-ctp-surface2">*</span>
                        </a>
                        <a href="mailto:vineet.prajapati.cg@gmail.com" className="flex items-center space-x-2 hover:text-ctp-peach transition-colors">
                            <Mail size={16} /> <span>vineet.prajapati.cg[at]gmail.com</span>
                        </a>
                    </div>
                </div>
            </section>


        </main>
    );
};

export default About;
