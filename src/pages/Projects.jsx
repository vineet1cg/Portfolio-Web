import React from 'react';
import { Folder, Star } from 'lucide-react';
import WidgetCard from '../components/WidgetCard';

const ProjectCard = ({ title, date, desc, tags, repo, stars, owner }) => {
    return (
        <WidgetCard className="p-0 overflow-hidden flex flex-col group cursor-pointer border border-ctp-crust hover:border-ctp-peach/50 transition-all duration-300">
            {/* Embedded Graphic */}
            <div className="h-48 bg-ctp-surface0 p-4 border-b border-ctp-surface0 relative">
                <div className="w-full h-full bg-ctp-crust rounded-lg shadow-lg border border-ctp-surface1 overflow-hidden flex flex-col group-hover:scale-[1.02] transition-transform duration-500">
                    <div className="p-3 flex justify-between items-center bg-ctp-surface0/30 border-b border-ctp-surface0">
                        {/* Traffic lights */}
                        <div className="flex space-x-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-ctp-red"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-ctp-yellow"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-ctp-green"></div>
                        </div>
                        <div className="flex items-center space-x-1 text-ctp-text text-xs">
                            <span className="tabular-nums font-mono">{stars}</span>
                            <Star size={10} fill="currentColor" />
                        </div>
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                        <div className="font-mono text-sm text-ctp-text mb-2 block truncate">
                            <span className="text-ctp-peach">{owner}</span> / {repo}
                        </div>
                        <p className="text-xs font-mono text-ctp-subtext0 line-clamp-3 leading-relaxed">
                            {desc}
                        </p>
                        <div className="mt-auto flex justify-between items-end">
                             <div className="w-6 h-6 rounded-full bg-ctp-surface2 border border-ctp-surface1"></div>
                             <span className="text-[10px] font-mono text-ctp-surface2">Vineet</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Details */}
            <div className="p-6 flex flex-col flex-1 bg-ctp-base relative z-10 font-mono">
                <div className="flex justify-between items-baseline mb-3">
                    <h3 className="text-lg font-bold text-ctp-text group-hover:text-ctp-peach transition-colors">{title}</h3>
                    <span className="text-xs text-ctp-surface2 tabular-nums">{date}</span>
                </div>
                
                <p className="text-[13px] text-ctp-subtext0 mb-5 leading-relaxed flex-1">
                    {desc}
                </p>

                <div className="flex items-center space-x-2">
                    <span className="text-ctp-peach">🏷</span>
                    <div className="flex flex-wrap gap-2">
                        {tags.map((tag, i) => (
                            <span key={i} className="px-2 py-0.5 text-[11px] rounded bg-ctp-surface0 text-ctp-text border border-ctp-surface1">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </WidgetCard>
    );
};

const Projects = () => {
    return (
        <main className="flex-1 max-w-5xl mx-auto w-full px-4 md:px-8 py-8 animate-in fade-in duration-500">
            <div className="flex items-center space-x-3 mb-12">
                <Folder size={28} strokeWidth={2.5} className="text-ctp-peach" />
                <h1 className="text-4xl font-bold font-mono text-ctp-text tracking-tight">Projects</h1>
            </div>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <ProjectCard 
                    title="Banking Backend System"
                    date="2026"
                    desc="A backend-focused banking system designed to simulate real-world financial operations. RESTful API architecture with secure authentication & transaction management."
                    tags={['node.js', 'express', 'mongodb', 'rest-api']}
                    repo="Banking-Backend"
                    owner="vineet1cg"
                    stars="0"
                />
                <ProjectCard 
                    title="Private Gallery Using MERN Stack"
                    date="2026"
                    desc="A private image gallery built natively to explore the depth of scalable MERN operations intertwined with secure endpoints."
                    tags={['react', 'mongodb', 'express', 'node']}
                    repo="Private-Gallery"
                    owner="vineet1cg"
                    stars="0"
                />
            </section>
            
        </main>
    );
};

export default Projects;
