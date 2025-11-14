import { ArrowUpRight, Forward } from "lucide-react";
import { Button } from "./ui/button";
import { AnimatedGridPattern } from "./ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export default function CTABanner() {
  return (
    <div className="px-6">
      <div className="dark:border relative overflow-hidden my-20 w-full dark bg-background text-foreground max-w-screen-lg mx-auto rounded-2xl py-10 md:py-16 px-6 md:px-14">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          className={cn(
            "[mask-image:radial-gradient(400px_circle_at_right,white,rgba(255,255,255,0.6),transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
          )}
        />
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          className={cn(
            "[mask-image:radial-gradient(400px_circle_at_top_left,white,rgba(255,255,255,0.6),transparent)]",
            "inset-x-0 inset-y-0 h-[200%] skew-y-12"
          )}
        />
        <div className="relative z-0 flex flex-col gap-3 items-center text-center">
          <h3 className="text-3xl md:text-4xl font-semibold">
            Ready to Elevate Your Experience?
          </h3>
          <p className="mt-2 text-base md:text-lg ">
            Join the Early Access now and unlock the full potential of socializing. Experience a world where connections are made, memories are shared, and inclusion is the norm.
          </p>
          <form className="mt-6 flex items-center gap-2">
              <Input  type="email" placeholder="Enter your email" />
            <Button size="lg">
            Join<ArrowUpRight className="!h-5 !w-5" />
          </Button>
            </form>
        </div>
        
        
        
      </div>
    </div>
  );
}
