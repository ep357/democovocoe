import {
  BadgeDollarSign,
  Route,
  ShieldCheck,
  Truck,
  Undo2,
  Shield,
  UserRoundCheck,
  Ban,
  Users,
} from "lucide-react";

const faq = [
  {
    icon: Shield,
    question: " Is Congruention safe to use?",
    answer:
      "Yes. We employ strict profile verification, offer reporting and blocking features, and educate users on safe socializing practices to ensure a secure environment.",
  },
  {
    icon: Ban,
    question: "How do I report inappropriate behavior?",
    answer:
      "If you encounter inappropriate behavior, please use the reporting feature in the app or contact our support team with details.",
  },
  {
    icon: Users,
    question: "Can I create my own social groups or events?",
    answer:
      "Yes, users can create and manage groups or host events to invite others, making it easy to organize gatherings and expand your social network.",
  },
  {
    icon: BadgeDollarSign,
    question: "Are there community guidelines I need to follow?",
    answer:
      "Yes, we have clear community guidelines to ensure respectful and positive interactions. Violations may result in warnings or account suspension.",
  },
  {
    icon: ShieldCheck,
    question: "How do I become a verified user?",
    answer:
      "To become a verified user, please submit your identification documents through the verification section in your profile settings.",
  },
  {
    icon: UserRoundCheck,
    question: "How does the matching process work?",
    answer:
      "Our matching algorithm considers your interests, location, and social preferences to suggest compatible individuals and groups, making it easier to find like-minded companions.",
  },
];

const FAQ = () => {
  return (
    <div
      id="faq"
      className="min-h-screen flex items-center justify-center px-6 py-12 xs:py-20"
    >
      <div className="max-w-screen-lg">
        <h2 className="text-3xl xs:text-4xl md:text-5xl !leading-[1.15] font-bold tracking-tight text-center">
          Frequently Asked Questions
        </h2>
        <p className="mt-3 xs:text-lg text-center text-muted-foreground">
          Quick answers to common questions about our products and services.
        </p>

        <div className="mt-12 grid md:grid-cols-2 bg-background rounded-xl overflow-hidden outline outline-[1px] outline-border outline-offset-[-1px]">
          {faq.map(({ question, answer, icon: Icon }) => (
            <div key={question} className="border p-6 -mt-px -ml-px">
              <div className="mb-3 h-10 w-10 flex items-center justify-center rounded-full bg-primary/5 dark:bg-primary/10 text-primary">
                <Icon className="h-4 w-4 xs:h-6 xs:w-6" />
              </div>
              <div className="mt-3 mb-2 flex items-start gap-2 text-lg xs:text-[1.35rem] font-semibold tracking-tight">
                <span>{question}</span>
              </div>
              <p className="text-sm xs:text-base">{answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
