import React from 'react';
import BookCard from './BookCard';
import { ChevronRight } from 'lucide-react';

const Fanfiction = () => {
    const books = [
        { title: "Code Blue", author: "Author 1", color: "bg-blue-400" },
        { title: "Flicker", author: "Author 2", color: "bg-orange-200" },
        { title: "Havoc", author: "Author 3", color: "bg-red-400" },
        { title: "Run", author: "Author 4", color: "bg-gray-300" },
        { title: "Zelda", author: "Author 5", color: "bg-yellow-400" },
        { title: "Dust", author: "Author 6", color: "bg-black text-white" },
    ];

    return (
        <section className="py-16 bg-[#C2D1FF] relative overflow-hidden">
            {/* Background decorations - simplified */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                {/* Add some subtle shapes if needed */}
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex items-center justify-center mb-10">
                    <h2 className="text-2xl font-bold text-gray-900">Must-read Fanfiction</h2>
                </div>

                <div className="flex justify-center gap-6 flex-wrap md:flex-nowrap overflow-x-auto pb-4 scrollbar-hide">
                    {books.map((book, index) => (
                        <BookCard
                            key={index}
                            title={book.title}
                            author={book.author}
                            coverColor={book.color}
                            className="w-36 md:w-44"
                        />
                    ))}
                    <div className="flex-shrink-0 w-12 flex items-center justify-center">
                        <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50">
                            <ChevronRight className="w-5 h-5 text-gray-600" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Fanfiction;
