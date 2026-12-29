import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Button } from "./ui/button";
import { Code, Database, Brush, Laptop, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const category = [
  {
    name: "Frontend Developer",
    icon: <Code className="w-5 h-5 mr-2" />,
    color: "bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white",
  },
  {
    name: "Backend Developer",
    icon: <Database className="w-5 h-5 mr-2" />,
    color: "bg-green-100 text-green-600 hover:bg-green-600 hover:text-white",
  },
  {
    name: "Data Science",
    icon: <Laptop className="w-5 h-5 mr-2" />,
    color: "bg-purple-100 text-purple-600 hover:bg-purple-600 hover:text-white",
  },
  {
    name: "Graphic Designer",
    icon: <Brush className="w-5 h-5 mr-2" />,
    color: "bg-pink-100 text-pink-600 hover:bg-pink-600 hover:text-white",
  },
  {
    name: "FullStack Developer",
    icon: <Sparkles className="w-5 h-5 mr-2" />,
    color: "bg-orange-100 text-orange-600 hover:bg-orange-600 hover:text-white",
  },
];

const CategoryCarousel = () => {
  const navigate = useNavigate();

  return (
    <div className="py-16 bg-gradient-to-b from-white via-gray-50 to-gray-100">
      
      {/* Heading Section */}
      <div className="text-center mb-12">
        <span className="px-4 py-2 rounded-full bg-[#F3E8FF] text-[#6A38C2] font-medium text-sm">
          Popular Categories
        </span>

        <h2 className="text-4xl md:text-5xl font-extrabold mt-4">
          Explore Trending{" "}
          <span className="text-[#6A38C2]">Job Categories</span>
        </h2>

        <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">
          Discover opportunities tailored to your skills, passion, and career growth.
        </p>
      </div>

      {/* Carousel Section */}
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full max-w-6xl mx-auto"
      >
        <CarouselContent>
          {
            category.map((cat, index) => (
            <CarouselItem
              key={index}
              className="sm:basis-1/2 lg:basis-1/3"
            >
              <div className="p-4">
                <Button onClick={() => navigate("/browse")}
                  variant="outline"
                  className={`w-full h-24 rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-none flex items-center justify-center text-lg font-semibold ${cat.color}`}
                >
                  
                  {cat.icon}
                  {cat.name}
                </Button>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Navigation Buttons */}
        <CarouselPrevious className="hidden md:flex bg-white shadow-lg border border-gray-200 hover:bg-[#6A38C2] hover:text-white" />
        <CarouselNext className="hidden md:flex bg-white shadow-lg border border-gray-200 hover:bg-[#6A38C2] hover:text-white" />
      </Carousel>

      {/* Bottom Note */}
      <div className="text-center mt-10">
        <p className="text-gray-400 text-sm">
          Swipe or use arrows to explore more categories
        </p>
      </div>
    </div>
  );
};

export default CategoryCarousel;