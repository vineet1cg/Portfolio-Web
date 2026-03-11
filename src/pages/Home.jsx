import React, { useState, useEffect } from 'react';
import WidgetCard from '../components/WidgetCard';
import { Github, Linkedin, Twitter, MapPin, Calendar, GitCommit, Link as LinkIcon, Info, Terminal, BookOpen, Palette, Youtube, PenTool } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Home = () => {
    const [clicks, setClicks] = useState(0);
    const { theme } = useTheme();
    const [recentCommits, setRecentCommits] = useState([
        { m: "Loading commits...", sha: "......", url: "https://github.com/vineet1cg" },
        { m: "Fetching from GitHub API...", sha: "......", url: "https://github.com/vineet1cg" },
        { m: "Please wait...", sha: "......", url: "https://github.com/vineet1cg" }
    ]);
    const [latestPosts, setLatestPosts] = useState([
        { t: "Loading posts...", d: "Pending...", url: "#" },
        { t: "Fetching from Dev.to...", d: "Pending...", url: "#" }
    ]);

    useEffect(() => {
        const fetchCommits = async () => {
            try {
                const response = await fetch('https://api.github.com/users/vineet1cg/events/public');
                if (!response.ok) return;
                const events = await response.json();
                
                let commitsList = [];
                
                for (const event of events) {
                    if (event.type === 'PushEvent') {
                        const repoName = event.repo.name.split('/')[1] || event.repo.name;
                        const commits = event.payload.commits || [];
                        
                        if (commits.length > 0) {
                            for (const commit of commits) {
                                commitsList.push({
                                    m: `${repoName}: ${commit.message.split('\n')[0]}`,
                                    sha: commit.sha.substring(0, 7),
                                    url: `https://github.com/${event.repo.name}/commit/${commit.sha}`
                                });
                                if (commitsList.length >= 3) break;
                            }
                        } else if (event.payload.head) {
                            commitsList.push({
                                m: `${repoName}: Push to ${event.payload.ref?.split('/').pop() || 'main'}`,
                                sha: event.payload.head.substring(0, 7),
                                url: `https://github.com/${event.repo.name}/commit/${event.payload.head}`
                            });
                        }
                    }
                    if (commitsList.length >= 3) break;
                }
                
                if (commitsList.length > 0) {
                    setRecentCommits(commitsList);
                } else {
                    setRecentCommits([{ m: "No recent commits found.", sha: "clean", url: "https://github.com/vineet1cg" }]);
                }
            } catch (error) {
                console.error("Error fetching commits:", error);
                setRecentCommits([{ m: "Failed to load activity.", sha: "error", url: "https://github.com/vineet1cg" }]);
            }
        };

        const fetchPosts = async () => {
            try {
                const response = await fetch('https://dev.to/api/articles?username=vineet1cg&per_page=4');
                if (!response.ok) return;
                const articles = await response.json();
                const formattedPosts = articles.map(a => ({
                    t: a.title,
                    d: new Date(a.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                    url: a.url
                }));
                if (formattedPosts.length > 0) {
                    setLatestPosts(formattedPosts);
                } else {
                    setLatestPosts([{ t: "No posts found yet.", d: "...", url: "https://dev.to/vineet1cg" }]);
                }
            } catch (error) {
                console.error("Error fetching posts:", error);
                setLatestPosts([{ t: "Failed to load posts.", d: "Error", url: "#" }]);
            }
        };

        fetchCommits();
        fetchPosts();
    }, []);

    return (
        <main className="flex-1 max-w-5xl mx-auto w-full px-4 md:px-8 py-4 space-y-6 animate-in fade-in duration-500">

            {/* Intro Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <WidgetCard className="md:col-span-2 flex flex-col justify-center min-h-[250px]">
                    <h1 className="text-3xl font-bold mb-4">Hello, I'm <span style={{ color: 'rgb(250, 179, 135)' }}>Vineet Prajapati</span>.</h1>
                    <p className="text-ctp-surface2 mb-8 max-w-xl leading-relaxed">
                        MERN Stack Developer • DevOps Enthusiast • Lifelong Learner. 
                        I enjoy building scalable backend systems and clean frontend experiences.
                    </p>
                    <div className="flex space-x-3 mt-auto">
                        <a href="https://github.com/vineet1cg" target="_blank" rel="noreferrer" className="p-2.5 border border-ctp-crust bg-ctp-crust/50 rounded-lg hover:border-ctp-peach text-ctp-text hover:text-ctp-peach transition-all">
                            <Github size={18} />
                        </a>
                        <a href="https://www.linkedin.com/in/vineet-prajapati-680a0b394/" target="_blank" rel="noreferrer" className="p-2.5 border border-ctp-crust bg-ctp-crust/50 rounded-lg hover:border-ctp-peach text-ctp-text hover:text-ctp-peach transition-all">
                            <Linkedin size={18} />
                        </a>
                        <a href="https://www.youtube.com/@VineetPrajapati-m9g" target="_blank" rel="noreferrer" className="p-2.5 border border-ctp-crust bg-ctp-crust/50 rounded-lg hover:border-ctp-peach text-ctp-text hover:text-ctp-peach transition-all">
                            <Youtube size={18} />
                        </a>
                        <a href="https://dev.to/vineet1cg" target="_blank" rel="noreferrer" className="p-2.5 border border-ctp-crust bg-ctp-crust/50 rounded-lg hover:border-ctp-peach text-ctp-text hover:text-ctp-peach transition-all">
                            <PenTool size={18} />
                        </a>
                    </div>
                </WidgetCard>

                <WidgetCard className="flex flex-col items-center justify-center p-0 overflow-hidden relative min-h-[250px] group">
                    <div className="absolute inset-0 bg-gradient-to-br from-ctp-peach/20 to-transparent z-0 group-hover:scale-105 transition-transform duration-500"></div>
                    <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-ctp-crust z-10 shadow-xl group-hover:shadow-ctp-peach/20 transition-all duration-500">
                        <img src="https://ui-avatars.com/api/?name=Vineet&background=fe640b&color=fff&size=200" alt="Profile" className="w-full h-full object-cover" />
                    </div>
                </WidgetCard>
            </section>


            {/* Featured Projects Header */}
            <section className="pt-4 pb-2">
                <h2 className="text-xl font-bold font-mono text-ctp-text tracking-tight uppercase">Featured Projects 🚀</h2>
            </section>

            {/* Featured Projects Grid */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <WidgetCard className="p-0 overflow-hidden flex flex-col group cursor-pointer border border-ctp-crust hover:border-ctp-peach/50">
                    <div className="h-56 bg-ctp-crust relative overflow-hidden flex items-end justify-center px-8 pt-8">
                        <div className="absolute inset-0 bg-gradient-to-b from-ctp-blue/20 to-ctp-crust z-0"></div>
                        <div className="w-full h-full bg-ctp-base rounded-t-xl border-t border-x border-ctp-surface1 shadow-2xl relative z-10 transform translate-y-4 group-hover:translate-y-2 transition-transform duration-500 flex flex-col">
                            <div className="h-6 border-b border-ctp-surface0 flex items-center px-4 space-x-2">
                                <div className="w-2.5 h-2.5 rounded-full bg-ctp-red"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-ctp-yellow"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-ctp-green"></div>
                            </div>
                            {/* Mockup Content */}
                            <div className="p-4 flex flex-col space-y-3 opacity-50">
                                <div className="h-4 bg-ctp-surface0 rounded w-1/3"></div>
                                <div className="h-3 bg-ctp-surface0 rounded w-full"></div>
                                <div className="h-3 bg-ctp-surface0 rounded w-2/3"></div>
                            </div>
                        </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col bg-ctp-surface0 relative z-20">
                        <h3 className="text-xl font-bold mb-2 text-ctp-text group-hover:text-ctp-peach transition-colors">Banking Backend System</h3>
                        <p className="text-sm text-ctp-surface2 mb-4 flex-1">
                            A backend-focused banking system designed to simulate real-world financial operations with scalable design principles.
                        </p>
                        <div className="flex flex-wrap gap-2 font-mono">
                            <span className="px-2 py-1 text-xs rounded bg-ctp-crust/80 text-ctp-green border border-ctp-crust">node</span>
                            <span className="px-2 py-1 text-xs rounded bg-ctp-crust/80 text-ctp-yellow border border-ctp-crust">express</span>
                            <span className="px-2 py-1 text-xs rounded bg-ctp-crust/80 text-ctp-teal border border-ctp-crust">mongodb</span>
                        </div>
                    </div>
                </WidgetCard>

                <WidgetCard className="p-0 overflow-hidden flex flex-col group cursor-pointer border border-ctp-crust hover:border-ctp-peach/50">
                    <div className="h-56 bg-ctp-crust relative overflow-hidden flex items-end justify-center px-8 pt-8">
                        <div className="absolute inset-0 bg-gradient-to-b from-ctp-purple/20 to-ctp-crust z-0"></div>
                        <div className="w-full h-full bg-ctp-base rounded-t-xl border-t border-x border-ctp-surface1 shadow-2xl relative z-10 transform translate-y-4 group-hover:translate-y-2 transition-transform duration-500 overflow-hidden flex flex-col">
                            <div className="h-6 border-b border-ctp-surface0 bg-ctp-crust flex justify-center items-center">
                                <div className="text-[10px] text-ctp-surface1 font-mono">Terminal</div>
                            </div>
                            <div className="p-4 flex flex-col space-y-2 font-mono text-xs text-ctp-surface2 opacity-70">
                                <div>$ run build</div>
                                <div className="text-ctp-green">✓ Compiled successfully</div>
                                <div className="animate-pulse">_</div>
                            </div>
                        </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col bg-ctp-surface0 relative z-20">
                        <h3 className="text-xl font-bold mb-2 text-ctp-text group-hover:text-ctp-peach transition-colors">Private Gallery</h3>
                        <p className="text-sm text-ctp-surface2 mb-4 flex-1">
                            A private image gallery built using the MERN stack with secure authentication.
                        </p>
                        <div className="flex flex-wrap gap-2 font-mono">
                            <span className="px-2 py-1 text-xs rounded bg-ctp-crust/80 text-ctp-blue border border-ctp-crust">react</span>
                            <span className="px-2 py-1 text-xs rounded bg-ctp-crust/80 text-ctp-green border border-ctp-crust">mongo</span>
                        </div>
                    </div>
                </WidgetCard>
            </section>

            {/* Small Widgets Row */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Theme Widget */}
                <WidgetCard className="p-5 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                            <Palette size={16} className="text-ctp-peach" />
                            <span className="font-semibold text-sm">Theme</span>
                        </div>
                    </div>
                    <div className="bg-ctp-base rounded-lg border border-ctp-peach text-ctp-text p-1.5 mb-3 text-xs text-center font-medium shadow-sm capitalize">
                        {theme}
                    </div>
                    <div className="grid grid-cols-5 gap-y-2 gap-x-1 mb-3">
                        {['#f2d5cf', '#eebebe', '#f4b8e4', '#ca9ee6', '#e78284', '#ea999c', '#ef9f76', '#e5c890', '#a6d189', '#81c8be'].map((bg, i) => (
                            <div key={i} className={`w-4 h-4 rounded-full ${i === 6 ? 'ring-2 ring-ctp-peach ring-offset-2 ring-offset-ctp-surface0' : ''}`} style={{ backgroundColor: bg }}></div>
                        ))}
                    </div>
                    <div className="text-[11px] text-ctp-surface2 mt-auto flex items-center space-x-1.5">
                        <div className="w-3 h-3 bg-ctp-crust rounded-sm border border-ctp-surface1"></div>
                        <span>Background effect: <span className="text-ctp-peach font-medium">off</span></span>
                    </div>
                </WidgetCard>

                {/* Let's Connect */}
                <WidgetCard className="p-5 flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                            <Calendar size={16} className="text-ctp-peach" />
                            <span className="font-semibold text-sm">Let's Connect</span>
                        </div>
                    </div>
                    <p className="text-sm text-ctp-surface2 mb-4 leading-relaxed flex-1">
                        Always open to interesting projects and conversations.
                    </p>
                    <a href="mailto:vineet.prajapati.cg@gmail.com" className="w-full py-2.5 bg-ctp-peach hover:scale-[1.02] active:scale-95 text-ctp-base rounded-lg text-sm font-bold transition-transform shadow-md flex items-center justify-center space-x-2">
                        <Calendar size={14} strokeWidth={2.5} />
                        <span>Email Me</span>
                    </a>
                </WidgetCard>

                {/* Location Map */}
                <WidgetCard className="p-5 flex flex-col relative overflow-hidden group">
                    <div className="absolute inset-0 bg-ctp-crust opacity-0 group-hover:opacity-10 transition-opacity"></div>
                    <div className="flex justify-between items-center mb-3 relative z-10">
                        <div className="flex items-center space-x-2">
                            <MapPin size={16} className="text-ctp-peach" />
                            <span className="font-semibold text-sm">Based In</span>
                        </div>
                        <span className="text-ctp-peach text-sm">📍</span>
                    </div>
                    <div className="bg-[#1e1e2e] h-24 rounded-lg w-full mb-3 flex items-center justify-center overflow-hidden relative border border-ctp-surface1/20 shadow-inner z-10">
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1e1e2e]/80 to-transparent z-10"></div>
                        {/* Map Placeholder Image */}
                        <div className="w-[150%] h-[150%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-ctp-surface1/20 via-transparent to-transparent flex items-center justify-center">
                            <div className="grid grid-cols-6 grid-rows-4 gap-0.5 opacity-20 transform -rotate-12 w-full h-full">
                                {[...Array(24)].map((_, i) => <div key={i} className="bg-white/50 rounded-sm"></div>)}
                            </div>
                        </div>
                        <div className="absolute bottom-2 text-center text-ctp-text font-bold text-xs tracking-[0.2em] z-20">INDIA</div>
                    </div>
                    <div className="flex justify-between text-xs text-ctp-surface2 mt-auto font-mono z-10">
                        <span>India</span>
                        <span className="text-ctp-peach">☀️ IST Time</span>
                    </div>
                </WidgetCard>

                {/* Click Counter */}
                <WidgetCard className="p-5 flex flex-col items-center justify-center relative overflow-hidden">
                    <Info size={14} className="absolute top-4 right-4 text-ctp-surface2 hover:text-ctp-text transition-colors cursor-help" />
                    <div className="text-4xl font-mono font-bold text-ctp-peach mb-4 tabular-nums tracking-tighter">
                        {Math.max(0 + clicks, 0).toLocaleString().padStart(2, '0')}
                    </div>
                    <button
                        onClick={() => setClicks(c => c + 1)}
                        className="px-6 py-2.5 bg-ctp-peach hover:bg-[#ff7b2b] hover:shadow-[0_0_15px_rgba(254,100,11,0.4)] active:scale-95 text-ctp-base font-bold rounded-lg transition-all shadow-md z-10"
                    >
                        CLICK ME
                    </button>
                    <div className="text-xs text-ctp-surface2 mt-4 font-mono">you've clicked {clicks} times</div>
                </WidgetCard>
            </section>

            {/* Feeds */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <WidgetCard className="p-6">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center space-x-2">
                            <GitCommit size={18} className="text-ctp-surface2" />
                            <span className="font-semibold text-[15px]">Recent Commits</span>
                        </div>
                        <span className="text-ctp-peach text-xs font-mono">[info]</span>
                    </div>
                    <div className="space-y-4 font-mono text-[13px]">
                        {recentCommits.map((commit, i) => (
                            <a href={commit.url} target="_blank" rel="noreferrer" key={i} className="flex justify-between items-center text-ctp-surface1 hover:text-ctp-text transition-colors cursor-pointer group block">
                                <span className="truncate max-w-[70%] text-ctp-surface2 group-hover:text-ctp-text">{commit.m}</span>
                                <div className="flex space-x-2 font-mono tabular-nums">
                                    <span className="text-ctp-peach">{commit.sha}</span>
                                </div>
                            </a>
                        ))}
                    </div>
                    <a href="https://github.com/vineet1cg" target="_blank" rel="noreferrer" className="mt-6 flex items-center space-x-1 w-max text-xs text-ctp-peach hover:underline cursor-pointer group">
                        <span>View on GitHub</span>
                        <LinkIcon size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                    <div className="mt-4 h-1.5 w-full bg-ctp-crust rounded-full overflow-hidden flex">
                        <div className="bg-ctp-blue h-full w-[40%]"></div>
                        <div className="bg-ctp-peach h-full w-[35%]"></div>
                        <div className="bg-ctp-green h-full w-[15%]"></div>
                        <div className="bg-ctp-yellow h-full w-[5%]"></div>
                        <div className="bg-ctp-mauve h-full w-[5%]"></div>
                    </div>
                </WidgetCard>

                <WidgetCard className="p-6">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center space-x-2">
                            <BookOpen size={18} className="text-ctp-surface2" />
                            <span className="font-semibold text-[15px]">Latest Posts</span>
                        </div>
                        <LinkIcon size={14} className="text-ctp-peach hover:scale-110 transition-transform cursor-pointer" />
                    </div>
                    <div className="space-y-4 font-mono text-[13px]">
                        {latestPosts.map((post, i) => (
                            <a href={post.url} target="_blank" rel="noreferrer" key={i} className="flex justify-between items-center text-ctp-surface2 hover:text-ctp-text transition-colors cursor-pointer group block">
                                <span className="truncate max-w-[75%] group-hover:text-ctp-peach transition-colors">{post.t}</span>
                                <div className="flex items-center space-x-2">
                                    <span className="hidden sm:inline opacity-50">-</span>
                                    <span className="whitespace-nowrap tabular-nums">{post.d}</span>
                                </div>
                            </a>
                        ))}
                    </div>
                </WidgetCard>
            </section>

        </main>
    );
};

export default Home;
