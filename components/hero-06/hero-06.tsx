'use client';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, CirclePlay } from "lucide-react";
import { BackgroundPattern } from "./background-pattern";
import Link from "next/link";
import { FireworksBackground } from "./fireworks-background";
const Hero06 = () => {
  return (
    
    <div className="min-h-[calc(100vh-6rem)] flex flex-col items-center py-20 px-6">
      <BackgroundPattern />
      
  

      <div className="relative  text-center max-w-3xl">
        <Badge className="bg-primary rounded-[7px] py-1 border-none">
                    Beta is available now! 🚀
                  </Badge>
        <h1 className="mt-6 max-w-[20ch] text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold !leading-[1.2] tracking-tight">
            Connect. Celebrate. Congruent.
          </h1>
        <p className="mt-6 max-w-[60ch] xs:text-lg">
            Seamlessly discover nearby events, join groups, chat in real-time, and always feel included wherever you go. 
            With safety and trust at the core, Mingval ensures every interaction is secure, respectful, and full of joy.
          </p>
        <div className="mt-12 flex items-center justify-center gap-4">
          <Button size="lg" className=" text-base rounded-[7px] ">
            Get Started <ArrowUpRight className="h-5! w-5!" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="rounded-[7px] text-base shadow-none"
          >
            <CirclePlay className="h-5! w-5!  " /> Watch Demo
          </Button>
        </div>
      </div>
    </div>
    
    
  );
};

export default Hero06;
