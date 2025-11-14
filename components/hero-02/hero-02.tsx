import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, CirclePlay, Square } from "lucide-react";
import Link from "next/link";
import React from "react";

const Hero02 = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-(--breakpoint-xl) w-full mx-auto grid lg:grid-cols-2 gap-12 px-6 py-12">
        <div>
          
          <h1 className="mt-6 max-w-[17ch] text-4xl md:text-5xl lg:text-[2.75rem] xl:text-[3.25rem] font-semibold leading-[1.2]! tracking-tighter">
          Socializing Effortlessly
          </h1>
          <p className="mt-6 max-w-[60ch] sm:text-lg">
            At <span className="font-semibold">Congruention</span>, we believe that life's most meaningful moments are shared together. Our platform aims to connect people across all kinds of social gatherings—whether festivals, parties, meetups, or everyday events. We’re not just an app, we’re a vibrant space where friendships form, memories are made, and inclusion is the norm.
<br /><br />
Our mission seeks to help everyone find genuine companionship.
          </p>
          <div className="mt-12 flex items-center gap-4">
            <Button size="lg" className="rounded-[7px] text-base">
              Full Story <ArrowUpRight className="h-5! w-5!" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-[7px] text-base shadow-none"
            >
               Follow Us!
               <Square className="h-5! w-5!" />
            </Button>
          </div>
        </div>
      <div className="w-full aspect-video bg-accent rounded-xl" />
      </div>
    </div>
  );
};

export default Hero02;
