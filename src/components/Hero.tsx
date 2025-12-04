import React from 'react';

const Hero = () => {
    return (
        <section className="relative bg-[#FFF0E5] overflow-hidden min-h-[600px] flex items-center">
            {/* Background Curve - Simplified representation */}
            <div className="absolute top-0 right-0 w-2/3 h-full bg-white/0 z-0">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute top-0 right-0 h-full w-full text-white fill-current transform translate-x-1/3">
                    <path d="M0 0 C 30 50 50 100 100 100 L 100 0 Z" fill="white" opacity="0.5" />
                    {/* Note: This is a rough approximation of the curve. A precise SVG path would be needed for exact match. 
                For now, relying on the background color and layout. 
                The design has a white wave at the bottom/right.
            */}
                </svg>
                {/* Let's try a different approach for the curve using a large rounded div or clip-path if needed. 
             For this iteration, I'll focus on the content and a simple background.
         */}
            </div>

            {/* Content Container */}
            <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Left Content */}
                <div className="max-w-xl">
                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                        Come for the <br />
                        story. Stay for <br />
                        the connection.
                    </h1>
                    <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                        There's no other platform where you can read stories, connect with writers, and find your community.
                    </p>
                    <button className="px-8 py-3 bg-black text-white rounded-full font-bold text-lg hover:bg-gray-800 transition-colors">
                        Get Started
                    </button>
                    <p className="mt-4 text-xs text-gray-500">
                        Already have an account? <a href="#" className="font-bold text-gray-700 hover:underline">Log in</a>
                    </p>
                </div>

                {/* Right Content - Illustration Placeholder */}
                <div className="relative h-[500px] w-full flex items-center justify-center">
                    {/* 
                Since I don't have the exact illustration, I will create a composition 
                that mimics the "connection" theme with some abstract shapes or a placeholder.
            */}
                    <div className="relative w-full h-full">
                        {/* Placeholder for the complex illustration */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-96 h-96 bg-orange-500/20 rounded-full blur-3xl absolute"></div>
                            <div className="relative z-10 w-80 h-80 bg-orange-500 rounded-full flex items-center justify-center text-white text-center p-8 shadow-2xl transform rotate-3">
                                <span className="font-bold text-2xl">Community & Stories</span>
                            </div>
                            {/* Floating cards simulation */}
                            <div className="absolute top-1/4 right-10 bg-white p-4 rounded-xl shadow-lg w-48 z-20 transform -rotate-6">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                                    <div className="h-2 w-20 bg-gray-200 rounded"></div>
                                </div>
                                <div className="h-2 w-full bg-gray-100 rounded mb-1"></div>
                                <div className="h-2 w-2/3 bg-gray-100 rounded"></div>
                            </div>
                            <div className="absolute bottom-1/4 left-10 bg-white p-4 rounded-xl shadow-lg w-48 z-20 transform rotate-6">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                                    <div className="h-2 w-20 bg-gray-200 rounded"></div>
                                </div>
                                <div className="h-2 w-full bg-gray-100 rounded mb-1"></div>
                                <div className="h-2 w-2/3 bg-gray-100 rounded"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Wave/Curve - White background transition */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
                <svg className="relative block w-full h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#ffffff" fillOpacity="0"></path>
                    {/* Actually, the design has a white curve coming from the bottom right. 
                Let's use a simple clip-path or just let the next section be white.
                The hero background is #FFF0E5.
            */}
                </svg>
            </div>
        </section>
    );
};

export default Hero;
