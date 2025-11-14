import {
  Blocks,
  Bot,
  ChartPie,
  Film,
  MessageCircle,
  Settings2,
  Users,
  MapPinned,
  LockKeyhole
} from "lucide-react";
import React from "react";

const features = [
  {
    icon: Users,
    title: "Effortless Connections",
    description:
      "Find and connect with people nearby who share your interests in seconds.",
  },
  {
    icon: MapPinned,
    title: "Discover Local Events",
    description:
      "Browse and join social gatherings, parties, festivals, and community meetups near you.",
  },
  {
    icon: Bot,
    title: "AI-Powered Matching",
    description:
      "Match with people and groups based on your hobbies and preferences.",
  },
  {
    icon: Film,
    title: "Group Hangouts",
    description:
      "Seamlessly start conversations and plan hangouts with instant messaging.",
  },
  {
    icon: LockKeyhole,
    title: "Privacy & Security",
    description:
      "Track engagement, clicks, and user activity with intuitive charts and reports.",
  },
  {
    icon: MessageCircle,
    title: "Seamless Collaboration",
    description:
      "Seamlessly start conversations and plan hangouts with instant messaging.",
  },
];

const Features = () => {
  return (
    <div id="features" className="w-full py-12 xs:py-20 px-6">
      <h2 className="text-3xl xs:text-4xl sm:text-5xl font-bold tracking-tight text-center">
        Features that Make Socializing a Success
      </h2>
      <div className="w-full max-w-screen-lg mx-auto mt-10 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="flex flex-col bg-background border rounded-xl py-6 px-5"
          >
            <div className="mb-3 h-10 w-10 flex items-center justify-center rounded-full bg-primary/5 dark:bg-primary/10 text-primary ">
              <feature.icon className="h-6 w-6" />
            </div>
            <span className="text-lg font-semibold">{feature.title}</span>
            <p className="mt-1 text-foreground/80 text-[15px]">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
