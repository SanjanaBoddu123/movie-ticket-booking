
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Clock, Calendar } from 'lucide-react';

const MovieDetails = () => {
    const { id } = useParams();

    // In a real app, fetch movie details by ID. Using dummy data for now.
    const movie = {
        id,
        title: "Dune: Part Two",
        description: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
        genre: "Sci-Fi, Adventure",
        rating: 8.8,
        duration: "2h 46m",
        releaseDate: "Mar 01, 2024",
        image: "https://image.tmdb.org/t/p/original/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg", // Using original for higher res
        backdrop: "https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg"
    };

    return (
        <div className="relative">
            {/* Backdrop */}
            <div className="absolute inset-0 h-[50vh] overflow-hidden z-0">
                <img src={movie.backdrop} alt="Backdrop" className="w-full h-full object-cover opacity-30 mask-image-gradient" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900"></div>
            </div>

            <div className="relative z-10 pt-20 grid md:grid-cols-3 gap-8">
                {/* Poster */}
                <div className="md:col-span-1">
                    <img src={movie.image} alt={movie.title} className="rounded-lg shadow-2xl border-4 border-gray-800" />
                </div>

                {/* Info */}
                <div className="md:col-span-2 space-y-6 pt-8">
                    <h1 className="text-5xl font-bold">{movie.title}</h1>

                    <div className="flex gap-6 text-gray-300">
                        <div className="flex items-center gap-2">
                            <Star className="w-5 h-5 text-yellow-500" />
                            <span>{movie.rating} Rating</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-5 h-5 text-gray-400" />
                            <span>{movie.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-gray-400" />
                            <span>{movie.releaseDate}</span>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        {movie.genre.split(', ').map((g) => (
                            <span key={g} className="px-3 py-1 rounded-full bg-gray-800 border border-gray-700 text-sm">
                                {g}
                            </span>
                        ))}
                    </div>

                    <p className="text-lg leading-relaxed text-gray-300">
                        {movie.description}
                    </p>

                    <Link
                        to={`/book/${id}`}
                        className="inline-block bg-primary hover:bg-red-700 text-white text-xl font-bold px-8 py-4 rounded-lg transform hover:scale-105 transition-all shadow-lg hover:shadow-red-900/50"
                    >
                        Book Tickets
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
