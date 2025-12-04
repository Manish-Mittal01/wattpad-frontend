import heroImg from '../assets/hero.webp';

const Hero = () => {
    return (
        <section className="heroSection relative bg-[#FFF0E5] overflow-hidden min-h-[600px] flex items-center pb-32">
            {/* Content Container */}
            <div className="w-full px-6 relative max-w-[1800px] mx-auto z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Left Content */}
                <div className="max-w-xl">
                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                        Come for the <br />
                        story. Stay for <br />
                        the connection.
                    </h1>
                    <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                        Stories better than streaming and comments sections better than your group chat.
                    </p>
                    <button className="px-8 py-3 bg-black text-white rounded-full font-bold text-lg hover:bg-gray-800 transition-colors">
                        Get started
                    </button>
                    <p className="mt-4 text-xs text-gray-500">
                        Already have an account? <a href="#" className="font-bold text-gray-700 hover:underline">Log in</a>
                    </p>
                </div>

                {/* Right Content - Illustration */}
                <div className="relative h-[500px] w-full flex items-center justify-center">
                    <img src={heroImg} alt="Community and Stories" className="w-full h-full object-contain" />
                </div>
            </div>
        </section>
    );
};

export default Hero;
