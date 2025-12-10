import {
   Carousel,
   CarouselContent,
   CarouselItem,
   CarouselNext,
   CarouselPrevious,
} from "@/components/ui/carousel";
import { ChevronRight } from "lucide-react";
import fanFictionBg from '../assets/fanFictionCover.svg';

const Fanfiction = () => {
   const books = [
      { title: "Code Blue", author: "Author 1", image: "https://marketplace.canva.com/EAFPHUaBrFc/1/0/1003w/canva-black-and-white-modern-alone-story-book-cover-QHBKwQnsgzs.jpg" },
      { title: "The Tinker", author: "Author 2", image: "https://marketplace.canva.com/EAFPHUaBrFc/1/0/1003w/canva-black-and-white-modern-alone-story-book-cover-QHBKwQnsgzs.jpg" },
      { title: "Havoc", author: "Author 3", image: "https://marketplace.canva.com/EAFPHUaBrFc/1/0/1003w/canva-black-and-white-modern-alone-story-book-cover-QHBKwQnsgzs.jpg" },
      { title: "Time", author: "Author 4", image: "https://marketplace.canva.com/EAFPHUaBrFc/1/0/1003w/canva-black-and-white-modern-alone-story-book-cover-QHBKwQnsgzs.jpg" },
      { title: "Zelda", author: "Author 5", image: "https://marketplace.canva.com/EAFPHUaBrFc/1/0/1003w/canva-black-and-white-modern-alone-story-book-cover-QHBKwQnsgzs.jpg" },
      { title: "Dust", author: "Author 6", image: "https://marketplace.canva.com/EAFPHUaBrFc/1/0/1003w/canva-black-and-white-modern-alone-story-book-cover-QHBKwQnsgzs.jpg" },
      { title: "Code Blue", author: "Author 1", image: "https://marketplace.canva.com/EAFPHUaBrFc/1/0/1003w/canva-black-and-white-modern-alone-story-book-cover-QHBKwQnsgzs.jpg" },
      { title: "The Tinker", author: "Author 2", image: "https://marketplace.canva.com/EAFPHUaBrFc/1/0/1003w/canva-black-and-white-modern-alone-story-book-cover-QHBKwQnsgzs.jpg" },
   ];

   return (
      <section className="fanFictionSection">
         {/* Background Image */}
         <div className="relative max-w-[1560px] mx-auto flex justify-center items-center">
            <img
               src={fanFictionBg}
               alt="Background"
               className="fanFictionCoverImg object-contain"
            />

            <div className="absolute inset-y-[90px]">
               <div className="flex items-center justify-center mb-[11rem]">
                  <h3 className="text-5xl font-bold">Must-read Fanfiction</h3>
               </div>

               <Carousel
                  opts={{
                     align: "start",
                     loop: true,
                  }}
                  className="w-full max-w-[1320px] mx-auto"
               >
                  <CarouselContent className="-ml-4">
                     {books.map((book, index) => (
                        <CarouselItem key={index} className="pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/7">
                           <div className="group relative aspect-2/3 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1">
                              <img
                                 src={book.image}
                                 alt={book.title}
                                 className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                              {/* Title overlay on hover could be added here */}
                           </div>
                        </CarouselItem>
                     ))}
                     <CarouselItem className="pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/6 flex items-center justify-center">
                        <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50 transition-colors">
                           <ChevronRight className="w-6 h-6 text-gray-800" />
                        </button>
                     </CarouselItem>
                  </CarouselContent>
                  <CarouselPrevious className="hidden md:flex -left-12 border-none bg-white shadow-lg hover:bg-gray-50 text-gray-800" />
                  <CarouselNext className="hidden md:flex -right-12 border-none bg-white shadow-lg hover:bg-gray-50 text-gray-800" />
               </Carousel>
            </div>
         </div>

      </section>
   );
};

export default Fanfiction;
