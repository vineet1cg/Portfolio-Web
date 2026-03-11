import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = ({ onOpenMenu }) => {
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    return (
        <header className="flex justify-between items-center py-8 px-4 md:px-8 max-w-5xl mx-auto w-full z-10 relative">
            <div className="flex items-center space-x-2 text-lg">
                <Link to="/" className="text-ctp-peach hover:underline transition-all">~</Link>
                <span className="text-ctp-surface2">/</span>
                {pathnames.map((value, index) => {
                    const to = `/${pathnames.slice(0, index + 1).join('/')}`;
                    return (
                        <React.Fragment key={to}>
                            <Link to={to} className="text-ctp-text hover:text-ctp-peach hover:underline transition-all lowercase">
                                {value}
                            </Link>
                            <span className="text-ctp-surface2">/</span>
                        </React.Fragment>
                    );
                })}
            </div>

            <nav className="hidden md:flex space-x-6 items-center text-sm">
                <Link to="/about" className="text-ctp-surface2 hover:text-ctp-text transition-colors">About</Link>
                <Link to="/posts" className="text-ctp-surface2 hover:text-ctp-text transition-colors">Posts</Link>
                <Link to="/projects" className="text-ctp-surface2 hover:text-ctp-text transition-colors">Projects</Link>
                <Link to="/pics" className="text-ctp-surface2 hover:text-ctp-text transition-colors">Pics</Link>
                <button onClick={onOpenMenu} className="text-ctp-text hover:text-ctp-peach transition-colors font-medium">More...</button>
            </nav>

            <nav className="md:hidden">
                <button onClick={onOpenMenu} className="text-ctp-text hover:text-ctp-peach transition-colors font-medium">More...</button>
            </nav>
        </header>
    );
};

export default Header;
