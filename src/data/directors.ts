import strategistImg from "@/assets/director-strategist.png";
import skepticImg from "@/assets/director-skeptic.png";
import innovatorImg from "@/assets/director-innovator.png";
import numbersImg from "@/assets/director-numbers.png";
import advocateImg from "@/assets/director-advocate.png";

export interface Director {
  id: string;
  name: string;
  title: string;
  tagline: string;
  lens: string;
  image: string;
  color: string;
  borderColor: string;
  glowClass: string;
  bubbleBorder: string;
}

export const directors: Director[] = [
  {
    id: "thiel",
    name: "Peter Thiel",
    title: "The Contrarian",
    tagline: "Is this a monopoly or a commodity?",
    lens: "0→1 lens",
    image: strategistImg,
    color: "text-primary",
    borderColor: "border-primary/50",
    glowClass: "glow-box-green",
    bubbleBorder: "border-primary/40",
  },
  {
    id: "naval",
    name: "Naval Ravikant",
    title: "The Philosopher",
    tagline: "Where is the leverage?",
    lens: "Leverage lens",
    image: innovatorImg,
    color: "text-secondary",
    borderColor: "border-secondary/50",
    glowClass: "glow-box-secondary",
    bubbleBorder: "border-secondary/40",
  },
  {
    id: "buffett",
    name: "Warren Buffett",
    title: "The Oracle",
    tagline: "What is the durable competitive advantage?",
    lens: "Moat lens",
    image: numbersImg,
    color: "text-neon-cyan",
    borderColor: "border-neon-cyan/50",
    glowClass: "glow-box-cyan",
    bubbleBorder: "border-neon-cyan/40",
  },
  {
    id: "yc",
    name: "YC Partner",
    title: "The Operator",
    tagline: "Can you build an MVP in 2 weeks?",
    lens: "Execution lens",
    image: advocateImg,
    color: "text-accent",
    borderColor: "border-accent/50",
    glowClass: "glow-box-accent",
    bubbleBorder: "border-accent/40",
  },
  {
    id: "skeptic",
    name: "Diana Cross",
    title: "The Skeptic",
    tagline: "What kills this company?",
    lens: "Risk lens",
    image: skepticImg,
    color: "text-neon-red",
    borderColor: "border-neon-red/50",
    glowClass: "glow-box-red",
    bubbleBorder: "border-neon-red/40",
  },
];

export const EXAMPLE_IDEAS: Record<string, string> = {
  "AI voice agent for restaurants":
    "An AI-powered phone agent that handles restaurant reservations, takeout orders, and customer inquiries 24/7. It integrates with POS systems and learns each restaurant's menu. The buyer is restaurant owners doing 200+ covers per night who lose revenue to missed calls. Revenue model is monthly SaaS per location. Defensibility comes from proprietary training on thousands of restaurant-specific conversations.",
  "B2B SaaS for sales training":
    "An AI-first platform that trains SDRs using roleplay simulations and real call data. It cuts onboarding time from 60 days to under 30. The buyer is VP of Sales at mid-market SaaS companies. Revenue is per seat annually. Differentiation is that it learns from each company's own top performers.",
};
