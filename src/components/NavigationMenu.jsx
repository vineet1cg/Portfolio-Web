import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Palette, Info } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const NavigationMenu = ({ isOpen, onClose }) => {
    const { theme, setTheme } = useTheme();
    // Prevent scrolling when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    }, [isOpen]);

    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/10 backdrop-blur-[2px] z-40 transition-opacity"
                    onClick={onClose}
                />
            )}

            {/* Slide-out Menu */}
            <div
                className={`fixed top-0 right-0 h-full w-80 bg-ctp-base/80 backdrop-blur-xl z-50 transform transition-transform duration-300 ease-out border-l border-ctp-crust/50 overflow-y-auto overflow-x-hidden shadow-2xl
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
            >
                <div className="p-6 h-full flex flex-col">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-ctp-peach font-bold text-lg font-mono">Navigation</h2>
                        <button onClick={onClose} className="text-ctp-surface2 hover:text-ctp-peach transition-colors">
                            <X size={24} />
                        </button>
                    </div>

                    {/* Theme Section */}
                    <div className="mb-8">
                        <div className="flex justify-between items-center mb-4">
                            <div className="flex items-center space-x-2 text-ctp-text text-sm font-semibold">
                                <Palette size={16} className="text-ctp-peach" />
                                <span>Theme</span>
                            </div>
                        </div>

                        <div className="bg-ctp-crust/50 rounded-xl p-3 border border-ctp-surface0">
                            <div className="grid grid-cols-2 gap-2 mb-4">
                                {['latte', 'frappe', 'macchiato', 'mocha'].map((t) => (
                                    <button
                                        key={t}
                                        onClick={() => setTheme(t)}
                                        className={`py-1 px-2 rounded-md border text-sm font-medium capitalize transition-colors ${theme === t
                                                ? 'border-ctp-peach text-ctp-text bg-ctp-surface0/50'
                                                : 'border-transparent hover:bg-ctp-surface0 text-ctp-surface1'
                                            }`}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {/* Colored circles approximating Catppuccin accents */}
                                {['#f2d5cf', '#eebebe', '#f4b8e4', '#ca9ee6', '#e78284', '#ea999c', '#ef9f76', '#e5c890', '#a6d189', '#81c8be', '#99d1db', '#85c1dc', '#8caaee', '#babbf1'].map((bg, i) => (
                                    <button
                                        key={i}
                                        className={`w-5 h-5 rounded-full hover:scale-110 transition-transform ${i === 6 ? 'ring-2 ring-ctp-peach ring-offset-2 ring-offset-ctp-crust border-2 border-ctp-base' : ''}`}
                                        style={{ backgroundColor: bg }}
                                    ></button>
                                ))}
                            </div>

                            <div className="flex items-center space-x-2 text-xs text-ctp-surface1">
                                <div className="w-4 h-4 rounded bg-ctp-text"></div>
                                <span>Background effect: <span className="text-ctp-peach">off</span></span>
                            </div>
                        </div>
                    </div>

                    {/* Main Links */}
                    <div className="space-y-4 font-mono text-sm border-b border-ctp-crust pb-6 mb-6">
                        <Link to="/about" onClick={onClose} className="block text-ctp-surface1 hover:text-ctp-text transition-colors">About</Link>
                        <Link to="/posts" onClick={onClose} className="block text-ctp-surface1 hover:text-ctp-text transition-colors">Posts</Link>
                        <Link to="/projects" onClick={onClose} className="block text-ctp-surface1 hover:text-ctp-text transition-colors">Projects</Link>
                        <Link to="/pics" onClick={onClose} className="block text-ctp-surface1 hover:text-ctp-text transition-colors">Pics</Link>
                    </div>

                    {/* More Links */}
                    <div className="space-y-4 font-mono text-sm flex-1">
                        <p className="text-xs text-ctp-surface1 font-bold mb-2 uppercase tracking-wider">More</p>
                        <Link to="/resume" onClick={onClose} className="block text-ctp-surface1 hover:text-ctp-text transition-colors">Resume</Link>
                        <Link to="/tutorials" onClick={onClose} className="block text-ctp-surface1 hover:text-ctp-text transition-colors">Tutorials</Link>
                        <Link to="/notes" onClick={onClose} className="block text-ctp-surface1 hover:text-ctp-text transition-colors">Notes</Link>
                        <Link to="/terminal" onClick={onClose} className="block text-ctp-surface1 hover:text-ctp-text transition-colors">Terminal</Link>
                    </div>
                </div>
            </div>
        </>
    );
};

export default NavigationMenu;
