import CTABanner from "@/components/cta-banner";
import FAQ from "@/components/faq";
import Features from "@/components/features";
import Footer from "@/components/footer";
import Hero02 from "@/components/hero-02/hero-02";
import Hero04 from "@/components/hero-04/hero-04";
import Hero06 from "@/components/hero-06/hero-06";
import Contact02Page from "@/components/contact-02/contact-02";
import { Badge } from "@/components/ui/badge";


import { Navbar } from "@/components/navbar";

import Login09 from "@/components/login";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-16 xs:pt-20 sm:pt-24">
        <Hero06 />
        <Hero02 />
        <Hero04 />
        <Features />
        <CTABanner />
        <FAQ />
        <Contact02Page />

     
 
        <section className=" bg-white py-14 dark:bg-[#0f1512]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-xl border border-foreground/10 bg-background p-8 md:p-10">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div>
                <Badge className="bg-primary rounded-[7px] py-1 border-none">
                    Under construction! 🚧
                  </Badge>
                
                <h3 className="mt-4 text-2xl font-bold sm:text-3xl">We are currently under development</h3>
                <p className="mt-2 text-foreground/70">Stay tuned for the release. New features are shipping frequently.</p>
               
                <span></span>
                <div className="mt-6">
                  <Button size="lg" className=" text-base rounded-[7px] ">
            Learn More <ArrowUpRight className="h-5! w-5!" />
          </Button>
                 
                </div>
              </div>
              <div className="relative h-40 rounded-lg  md:h-48">
                <div className="absolute inset-4 rounded-lg border border-foreground/10 bg-primary" />
              </div>
            </div>
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-2 bg-primary" />
          </div>
        </div>
      </section>
        <Footer />
      </main>
    </>
  );
}
