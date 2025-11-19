import Link from "next/link";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function CarouselDemo() {
  const slides = [
    {
      img: "/bdm.jpeg",
      desc: "Playing Badminton",
    },
    {
      img: "/vball.jpeg",
      desc: "Playing Volley Ball",
    },
    {
      img: "/trav.jpeg",
      desc: "Traveling somewhere I can connect to nature",
    },
  ];

  return (
    <Carousel className="w-full max-w-xs">
      <CarouselContent>
        {slides.map((slide, index) => (
          <CarouselItem key={index}>
            <div className="p-2">
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  {/* IMAGE */}
                  <img
                    src={slide.img}
                    alt={`Slide ${index + 1}`}
                    className="w-full h-64 object-cover"
                  />

                  {/* DESCRIPTION */}
                  <div className="p-4 text-center bg-white">
                    <p className="text-gray-700 text-sm font-medium">
                      {slide.desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

export default function Home() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat text-gray-900 relative"
      style={{ backgroundImage: "url('/bg.jpeg')" }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* NAVBAR */}
      <nav className="w-full fixed top-0 left-0 bg-white/40 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-xl font-bold">My Portfolio</h1>

          <div className="flex gap-6 text-lg">
            <Link href="/" className="font-semibold text-blue-600">Home</Link>
            <Link href="/about" className="hover:text-blue-600">About</Link>
            <Link href="/education" className="hover:text-blue-600">Education</Link>
            <Link href="/hobby" className="hover:text-blue-600">Hobbies</Link>
            <Link href="/contact" className="hover:text-blue-600">Contact</Link>
          </div>
        </div>
      </nav>

      {/* CENTERED CAROUSEL WITH TITLE */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
        
        {/* TITLE */}
        <h2 className="text-5xl font-extrabold text-white mb-10 text-center">
          My Hobbies
        </h2>

        <CarouselDemo />
      </section>
    </div>
  );
}
