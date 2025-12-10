
import {
   Carousel,
   CarouselContent,
   CarouselItem,
   CarouselNext,
   CarouselPrevious,
} from "@/components/ui/carousel"
import trendingImg from '../assets/trendingNow.jpg';
import { ChevronRight } from "lucide-react";

export function TrendingCarousel() {
   return (
      <div className="w-full max-w-[1560px] mx-auto px-6 pb-12 pt-[24px]">
         <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Trending now</h2>
            <a href="#" className="text-sm font-bold text-gray-500 hover:text-black flex items-center transition-colors">
               See all <ChevronRight className="w-4 h-4" />
            </a>
         </div>
         <Carousel
            opts={{
               align: "start",
               loop: true,
            }}
            className="w-full"
         >
            <CarouselContent className="-ml-4">
               {Array.from({ length: 10 }).map((_, index) => (
                  <CarouselItem key={index} className="pl-4 md:basis-1/3 lg:basis-1/7">
                     <div className="p-1">
                        <div className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer aspect-2/3">
                           <img
                              src={trendingImg}
                              alt="Trending Book"
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                           />
                        </div>
                     </div>
                  </CarouselItem>
               ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-4" />
            <CarouselNext className="hidden md:flex -right-4" />
         </Carousel>
      </div>
   )
}
