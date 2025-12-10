import heroImg from '../assets/hero.webp';
import { Heart } from 'lucide-react';
import { TrendingCarousel } from './TrendingCarousel';

const Hero = () => {
   return (
      <>
         <section className="heroSection relative bg-[#FFF0E5] overflow-hidden min-h-[600px] py-20">
            {/* Content Container */}
            <div className="w-full px-6 lg:ps-[120px] relative max-w-[1800px] mx-auto z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center pb-[24px]">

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
               <div className="relative h-[500px] w-full flex items-center justify-end">
                  <img src={heroImg} alt="Community and Stories" className="h-full object-contain" />

                  {/* Card 1 - Top Left */}
                  <div className="absolute top-[25%] left-1/2 bg-white p-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] max-w-[350px] animate-in fade-in slide-in-from-bottom-4 duration-700 z-20 transform -rotate-2 -translate-x-1/2">
                     <div className="flex items-center  gap-3">
                        <div className="w-10 h-10 rounded-full bg-orange-100 overflow-hidden shrink-0 border-2 border-white shadow-sm">
                           <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                           <h3 className="font-bold text-sm text-gray-900 truncate">romantasygirli3</h3>
                           <p className="text-sm text-gray-600 mt-1 leading-snug">from banter to BREAKUP in two paragraphs? 😭</p>
                        </div>
                        <div className="">
                           <Heart className="w-3.5 h-3.5" />
                           <span className="text-xs font-medium">95</span>
                        </div>
                     </div>
                  </div>

                  {/* Card 2 - Bottom Right */}
                  <div className="absolute top-[50%] left-[calc(50%+40px)] bg-white p-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] max-w-[350px] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200 z-20 transform rotate-2 -translate-x-1/2">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-purple-100 overflow-hidden shrink-0 border-2 border-white shadow-sm">
                           <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka" alt="avatar" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                           <h3 className="font-bold text-sm text-gray-900 truncate">deleted_chapter</h3>
                           <p className="text-sm text-gray-600 mt-1 leading-snug">What in the Wattpad?! (i love it)</p>
                        </div>
                        <div className="">
                           <Heart className="w-3.5 h-3.5" />
                           <span className="text-xs font-medium">113</span>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
            <TrendingCarousel />
         </section>
      </>
   );
};

export default Hero;
