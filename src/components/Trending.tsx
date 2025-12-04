import React from 'react';
import BookCard from './BookCard';
import { ChevronRight } from 'lucide-react';

const Trending = () => {
    const books = [
        { title: "My Fake Boyfriend", author: "T.A.A", color: "bg-blue-200" },
        { title: "Campus Kings", author: "Alana", color: "bg-purple-200" },
        { title: "Taming the Street Racer", author: "NotJustAnyGirl", color: "bg-red-200" },
        { title: "Run", author: "M.J.", color: "bg-green-200" },
        { title: "Alpha Kane", author: "F.L.", color: "bg-yellow-200" },
        { title: "Big Shot", author: "Author Name", color: "bg-indigo-200" },
        { title: "The Games We Play", author: "BestWriter", color: "bg-pink-200" },
    ];

    return (
        <section className="py-12 bg-white">
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Trending now</h2>
                    <a href="#" className="text-sm font-bold text-gray-500 hover:text-black flex items-center">
                        See all <ChevronRight className="w-4 h-4" />
                    </a>
                </div>

                <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
                    {books.map((book, index) => (
                        <BookCard
                            key={index}
                            title={book.title}
                            author={book.author}
                            coverColor={book.color}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Trending;
