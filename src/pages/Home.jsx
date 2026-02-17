
import React from 'react';
import MovieCard from '../components/MovieCard';

// Dummy data for movies
const movies = [
    {
        id: 1,
        title: "Dune: Part Two",
        genre: "Sci-Fi, Adventure",
        rating: 8.8,
        image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg"
    },
    {
        id: 2,
        title: "Oppenheimer",
        genre: "Biography, Drama",
        rating: 8.4,
        image: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg"
    },
    {
        id: 3,
        title: "Spider-Man: Across the Spider-Verse",
        genre: "Animation, Action",
        rating: 8.6,
        image: "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg"
    },
    {
        id: 4,
        title: "Poor Things",
        genre: "Comedy, Drama",
        rating: 7.9,
        image: "https://image.tmdb.org/t/p/w500/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg"
    },
    {
        id: 5,
        title: "The Batman",
        genre: "Action, Crime",
        rating: 7.8,
        image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg"
    },
    {
        id: 6,
        title: "Interstellar",
        genre: "Sci-Fi, Adventure",
        rating: 8.7,
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    }
];

const Home = () => {
    return (
        <div>
            <section className="mb-12">
                <h1 className="text-4xl font-bold mb-2">Now Showing</h1>
                <p className="text-gray-400">Book tickets for the latest blockbusters</p>
            </section>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
};

export default Home;
