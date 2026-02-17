
import React from 'react';
import { Link } from 'react-router-dom';
import { Film, User, Search } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="bg-gray-800/50 backdrop-blur-md sticky top-0 z-50 border-b border-gray-700">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2 text-primary text-2xl font-bold tracking-tighter">
                    <Film className="w-8 h-8" />
                    <span>CineTix</span>
                </Link>

                <div className="hidden md:flex items-center gap-8 text-gray-300">
                    <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                    <Link to="/movies" className="hover:text-primary transition-colors">Movies</Link>
                    <Link to="/theaters" className="hover:text-primary transition-colors">Theaters</Link>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative hidden sm:block">
                        <input
                            type="text"
                            placeholder="Search movies..."
                            className="bg-gray-700 text-sm rounded-full px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-primary w-64"
                        />
                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                    </div>
                    <button className="bg-primary hover:bg-red-700 text-white px-6 py-2 rounded-full font-medium transition-colors flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Sign In
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
