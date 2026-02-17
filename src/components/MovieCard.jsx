
import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

const MovieCard = ({ movie }) => {
    return (
        <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:scale-105 duration-300 group">
            <div className="relative aspect-[2/3] overflow-hidden">
                <img
                    src={movie.image}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <Link to={`/movie/${movie.id}`} className="w-full bg-primary text-white py-2 rounded font-semibold text-center hover:bg-red-700 transition-colors">
                        Get Tickets
                    </Link>
                </div>
            </div>
            <div className="p-4">
                <h3 className="font-bold text-lg mb-1 truncate">{movie.title}</h3>
                <div className="flex justify-between items-center text-sm text-gray-400">
                    <span>{movie.genre}</span>
                    <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="w-4 h-4 fill-current" />
                        <span>{movie.rating}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieCard;
