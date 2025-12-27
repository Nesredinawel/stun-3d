import HeroCanvas from "../3d/HeroCanvas";
import { Navbar } from "../navbar/Navbar";

export default function Hero() {
  return (
<section className="relative w-screen h-screen">
      {/* Navbar (top layer) */}
      <div className="absolute top-0 left-0 w-full z-20">
        <Navbar />
      </div>
  <HeroCanvas />
  <div className="absolute inset-0 z-10 flex items-center justify-center">
    {/* Your hero text / buttons */}
  </div>
</section>
  )}
