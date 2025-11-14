import { ArrowUpRight, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

const Contact02Page = () => (

    <div className="text-center ">
      <h2 className="text-3xl xs:text-4xl md:text-5xl !leading-[1.15] font-bold tracking-tight text-center">
        Get In Touch
      </h2>
      <p className="mt-4 text-base sm:text-lg text-muted-foreground">
        Our friendly team is always here to chat.
      </p> 
      <form className="mx-auto mt-10 max-w-2xl space-y-4 rounded-xl border border-foreground/10 bg-white p-6 shadow-sm dark:bg-[#110f15]">
            
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <label htmlFor="name" className="text-sm font-medium">Name</label>
                <input id="name" name="name" type="text" placeholder="Your name" className="w-full rounded-md border border-foreground/15 bg-background px-3 py-2 text-sm outline-none ring-0 focus:border-[#7206c9]" />
              </div>
              <div className="space-y-1">
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <input id="email" name="email" type="email" placeholder="you@example.com" className="w-full rounded-md border border-foreground/15 bg-background px-3 py-2 text-sm outline-none focus:border-[#7206c9]" />
              </div>
            </div>
            <div className="space-y-1">
              <label htmlFor="message" className="text-sm font-medium">Message</label>
              <textarea id="message" name="message" rows={5} placeholder="Tell us how we can help…" className="w-full rounded-md border border-foreground/15 bg-background px-3 py-2 text-sm outline-none focus:border-[#7206c9]" />
            </div>
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-foreground/60">We'll get back within 2–3 business days.</p>
              
              <Button size="lg" className=" text-base rounded-[7px] ">
            Send message
          </Button>
            </div>
          </form>
      <div className="max-w-(--breakpoint-xl) mx-auto py-10 grid md:grid-cols-1 lg:grid-cols-3 gap-16 md:gap-10 px-1 md:px-0 w-full max-w-screen-lg mx-auto mt-10 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="text-center flex flex-col items-center bg-background border rounded-xl py-6 px-5">
          <div className="h-12 w-12 flex items-center justify-center bg-primary/5 dark:bg-primary/10 text-primary rounded-full">
            <MailIcon />
          </div>
          <h3 className="mt-6 font-semibold text-xl ">Email</h3>
          <p className="mt-2 text-muted-foreground">
            Our friendly team is here to help.
          </p>
          <Link
            className="mt-4 font-medium text-primary "
            href="mailto:ekanshpandit@gmail.com"
          >
            ekanshpandit@gmail.com
          </Link>
        </div>
        <div className="text-center flex flex-col items-center  bg-background border rounded-xl py-6 px-5">
          <div className="h-12 w-12 flex items-center justify-center bg-primary/5 dark:bg-primary/10 text-primary rounded-full">
            <MapPinIcon />
          </div>
          <h3 className="mt-6 font-semibold text-xl">Office</h3>
          <p className="mt-2 text-muted-foreground">
            Come say hello at our office HQ.
          </p>
          <Link
            className="mt-4 font-medium text-primary"
            href="https://map.google.com"
            target="_blank"
          >
            prateek wisteria, sector 77 <br /> Noida
          </Link>
        </div>
        <div className="text-center flex flex-col items-center  bg-background border rounded-xl py-6 px-5">
          <div className="h-12 w-12 flex items-center justify-center bg-primary/5 dark:bg-primary/10 text-primary rounded-full">
            <PhoneIcon />
          </div>
          <h3 className="mt-6 font-semibold text-xl">Phone</h3>
          <p className="mt-2 text-muted-foreground">Mon-Fri from 8am to 5pm.</p>
          <Link
            className="mt-4 font-medium text-primary"
            href="tel:ekanshpandit@gmail.com"
          >
            +91 9876543210
          </Link>
        </div>
      </div>
    </div>
  
);

export default Contact02Page;
