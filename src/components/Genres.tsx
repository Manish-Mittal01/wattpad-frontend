import { ChevronRight } from 'lucide-react';
import genresSectionSideImg from '../assets/genresSectionSideImg.png';
import {
   Carousel,
   CarouselContent,
   CarouselItem,
   CarouselNext,
   CarouselPrevious,
} from "@/components/ui/carousel";

const Genres = () => {
   const genres = [
      { name: "Romance", color: "bg-blue-100" },
      { name: "LGBTQ+", color: "bg-orange-100" },
      { name: "Werewolf", color: "bg-gray-100" },
      { name: "Fantasy", color: "bg-pink-100" },
      { name: "Fanfiction", color: "bg-red-100" },
      { name: "Wattpad Originals", color: "bg-orange-500" },
      { name: "New Adult", color: "bg-yellow-100" },
      { name: "Short Story", color: "bg-gray-200" },
   ];

   return (
      <section className="genereSection py-24 relative">
         <div className="container mx-auto px-6 max-w-[1400px]">
            {/* Top Section */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-16 mb-16">
               {/* Left Content */}
               <div className="w-full lg:w-1/2 space-y-6 z-10">
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-[1.1]">
                     All the genres. All the tropes. All you.
                  </h2>
                  <p className="text-lg text-gray-600 max-w-lg">
                     Find your next favorite read, no matter your mood or vibe (we're not judging).
                  </p>
               </div>

               {/* Right Image */}
               <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative z-0">
                  <img
                     src={genresSectionSideImg}
                     alt="Genres Illustration"
                     className="w-full max-w-2xl h-auto object-contain"
                  />
               </div>
            </div>

            {/* Bottom Section - Carousel */}
            <div className="w-full">
               <Carousel
                  opts={{
                     align: "start",
                     loop: true,
                  }}
                  className="w-full"
               >
                  <CarouselContent className="-ml-4">
                     {genres.map((genre, index) => (
                        <CarouselItem key={index} className="pl-4 basis-1/2 sm:basis-1/3 lg:basis-1/4">
                           <button
                              className="flex items-center p-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 border border-transparent hover:border-gray-100 group text-left w-full"
                           >
                              <div className={`w-12 h-12 rounded-full ${genre.color} mr-4 shrink-0`} />
                              <span className="text-gray-900 font-bold text-lg grow">{genre.name}</span>
                              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                           </button>
                        </CarouselItem>
                     ))}
                  </CarouselContent>
                  <CarouselPrevious className="hidden md:flex -left-12 border-none bg-white shadow-lg hover:bg-gray-50 text-gray-800" />
                  <CarouselNext className="hidden md:flex -right-12 border-none bg-white shadow-lg hover:bg-gray-50 text-gray-800" />
               </Carousel>
            </div>
         </div>
      </section>
   );
};

export default Genres;
