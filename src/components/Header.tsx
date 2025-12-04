import React, { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';

const Header = () => {
    const [isBrowseOpen, setIsBrowseOpen] = useState(false);

    return (
        <header className="flex items-center justify-between px-6 py-3 bg-white border-b border-gray-100 sticky top-0 z-50 font-sans">
            <div className="flex items-center gap-8">
                {/* Logo */}
                <a href="/" className="text-2xl font-bold text-orange-600 tracking-tighter">
                    w
                </a>

                {/* Navigation */}
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 relative">
                    <div
                        className="group flex items-center gap-1 cursor-pointer hover:text-black relative"
                        onMouseEnter={() => setIsBrowseOpen(true)}
                        onMouseLeave={() => setIsBrowseOpen(false)}
                    >
                        Browse <ChevronDown className="w-4 h-4" />

                        {/* Dropdown Menu */}
                        {isBrowseOpen && (
                            <div className="absolute top-full left-0 w-[600px] bg-white shadow-lg border border-gray-100 rounded-b-md p-6 grid grid-cols-3 gap-8 z-50">
                                <div className="col-span-2">
                                    <h3 className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-wider">Browse</h3>
                                    <div className="grid grid-cols-3 gap-y-3 gap-x-4 text-sm text-gray-700">
                                        <a href="#" className="hover:text-orange-600">Romance</a>
                                        <a href="#" className="hover:text-orange-600">Fanfiction</a>
                                        <a href="#" className="hover:text-orange-600">LGBTQ+</a>
                                        <a href="#" className="hover:text-orange-600">Wattpad Originals</a>
                                        <a href="#" className="hover:text-orange-600">Werewolf</a>
                                        <a href="#" className="hover:text-orange-600">New Adult</a>
                                        <a href="#" className="hover:text-orange-600">Fantasy</a>
                                        <a href="#" className="hover:text-orange-600">Short Story</a>
                                        <a href="#" className="hover:text-orange-600">Teen Fiction</a>
                                        <a href="#" className="hover:text-orange-600">Historical Fiction</a>
                                        <a href="#" className="hover:text-orange-600">Paranormal</a>
                                        <a href="#" className="hover:text-orange-600">Editor's Picks</a>
                                        <a href="#" className="hover:text-orange-600">Humor</a>
                                        <a href="#" className="hover:text-orange-600">Horror</a>
                                        <a href="#" className="hover:text-orange-600">Contemporary Lit</a>
                                        <a href="#" className="hover:text-orange-600">Diverse Lit</a>
                                        <a href="#" className="hover:text-orange-600">Mystery</a>
                                        <a href="#" className="hover:text-orange-600">Thriller</a>
                                        <a href="#" className="hover:text-orange-600">Science Fiction</a>
                                        <a href="#" className="hover:text-orange-600">The Wattys</a>
                                        <a href="#" className="hover:text-orange-600">Adventure</a>
                                        <a href="#" className="hover:text-orange-600">Non-Fiction</a>
                                        <a href="#" className="hover:text-orange-600">Poetry</a>
                                    </div>
                                </div>
                                <div className="col-span-1 border-l border-gray-100 pl-8">
                                    <h3 className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-wider">Wattpad Picks</h3>
                                    <div className="flex flex-col gap-3 text-sm text-gray-700">
                                        <a href="#" className="hover:text-orange-600">Reading Radar</a>
                                        <a href="#" className="hover:text-orange-600">Dangerous Vows 💍</a>
                                        <a href="#" className="hover:text-orange-600">Written in the Stars ✨</a>
                                        <a href="#" className="hover:text-orange-600">WEBTOON Production...</a>
                                        <a href="#" className="hover:text-orange-600">Wattpad Contests</a>
                                        <a href="#" className="hover:text-orange-600">Premium Picks</a>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="flex items-center gap-1 cursor-pointer hover:text-black">
                        Community <ChevronDown className="w-4 h-4" />
                    </div>
                </nav>

                {/* Search */}
                <div className="hidden md:flex items-center relative w-80">
                    <Search className="absolute left-3 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search"
                        className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-gray-300 transition-colors placeholder-gray-400"
                    />
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-6 text-sm font-medium">
                <div className="hidden md:flex items-center gap-1 cursor-pointer text-gray-600 hover:text-black">
                    Write <ChevronDown className="w-4 h-4" />
                </div>
                <button className="hidden md:block px-5 py-2 bg-[#005b60] text-white rounded-full hover:bg-[#004c50] transition-colors font-bold">
                    Download app
                </button>
                <a href="#" className="text-gray-600 hover:text-black font-bold">Log in</a>
                <a href="#" className="text-gray-600 hover:text-black font-bold">Sign Up</a>
            </div>
        </header>
    );
};

export default Header;
