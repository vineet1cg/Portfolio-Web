import React from 'react';
import { Github, Linkedin, Twitter, Instagram, GitCommit, Clock } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="max-w-5xl mx-auto w-full px-4 md:px-8 pb-6">
            <div className="bg-ctp-surface0 text-ctp-text rounded-2xl p-4 flex flex-col md:flex-row justify-between items-center text-sm shadow-sm border border-ctp-crust">
                <div className="flex items-center space-x-4 mb-4 md:mb-0">
                    <span className="font-medium">© 2026 Vineet Prajapati</span>
                    <span className="text-ctp-surface2">-</span>
                    <div className="flex items-center space-x-2">
                        <span className="w-3 h-3 rounded-full bg-ctp-green animate-pulse"></span>
                        <span>All Services Nominal</span>
                    </div>
                </div>

                <div className="flex items-center space-x-4 md:space-x-6">
                    <div className="flex items-center space-x-2 hidden sm:flex">
                        <Clock size={16} className="text-ctp-surface2" />
                        <span>00:10</span>
                    </div>
                    <span className="text-ctp-surface2 hidden sm:block">-</span>
                    <span className="hidden sm:block">00 views</span>
                    <span className="text-ctp-surface2 hidden sm:block">-</span>
                    <div className="flex items-center space-x-1 hidden sm:flex">
                        <GitCommit size={16} className="text-ctp-surface2" />
                        <span>b5f95e5</span>
                    </div>
                    <span className="text-ctp-surface2 hidden sm:block">-</span>
                    <div className="flex items-center space-x-4">
                        <a href="https://github.com/vineet1cg" target="_blank" rel="noreferrer" className="text-ctp-surface2 hover:text-ctp-peach transition-colors"><Github size={18} /></a>
                        <a href="https://www.linkedin.com/in/vineet-prajapati-680a0b394/" target="_blank" rel="noreferrer" className="text-ctp-surface2 hover:text-ctp-peach transition-colors"><Linkedin size={18} /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
