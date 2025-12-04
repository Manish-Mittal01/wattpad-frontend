import React from 'react';

interface BookCardProps {
    title: string;
    author?: string;
    coverColor?: string;
    className?: string;
}

const BookCard: React.FC<BookCardProps> = ({ title, author, coverColor = 'bg-gray-200', className }) => {
    return (
        <div className={`flex-shrink-0 w-32 md:w-40 cursor-pointer group ${className}`}>
            <div className={`w-full aspect-[2/3] rounded-md shadow-md overflow-hidden relative ${coverColor} transition-transform group-hover:scale-105 duration-300`}>
                {/* Placeholder for cover image */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center">
                    <span className="font-bold text-gray-800 text-sm md:text-base leading-tight line-clamp-3">{title}</span>
                    {author && <span className="text-xs text-gray-600 mt-1">{author}</span>}
                </div>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
        </div>
    );
};

export default BookCard;
