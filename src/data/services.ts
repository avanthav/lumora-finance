import type { SectionCopy, Service } from "@/types/content";

export const servicesSection: SectionCopy = {
  title: "Four ways we can help",
  description:
    "Amounts and terms below are examples for this demo, not real offers.",
};

export const services: Service[] = [
  {
    id: "personal-loans",
    name: "Personal loans",
    description:
      "Pay for a wedding, school fees or home repairs, and repay in equal monthly instalments.",
    icon: "personal-loan",
    facts: [
      { label: "Amount", value: "Rs. 50,000 to Rs. 3 million" },
      { label: "Term", value: "6 to 60 months" },
    ],
    chatPrompt: {
      label: "Ask about personal loans",
      message: "I would like to know more about personal loans.",
    },
  },
  {
    id: "vehicle-leasing",
    name: "Vehicle leasing",
    description:
      "Lease a car, van, motorbike or three-wheeler, whether it is brand new or registered.",
    icon: "vehicle-leasing",
    facts: [
      { label: "Finance", value: "Up to 70% of the vehicle value" },
      { label: "Term", value: "12 to 60 months" },
    ],
    chatPrompt: {
      label: "Ask about vehicle leasing",
      message: "I would like to know more about vehicle leasing.",
    },
  },
  {
    id: "fixed-deposits",
    name: "Fixed deposits",
    description:
      "Put savings aside at a rate that stays the same until the day your deposit matures.",
    icon: "fixed-deposit",
    facts: [
      { label: "Minimum", value: "Rs. 25,000" },
      { label: "Interest paid", value: "Monthly or at maturity" },
    ],
    chatPrompt: {
      label: "Ask about fixed deposits",
      message: "I would like to know more about fixed deposits.",
    },
  },
  {
    id: "gold-loans",
    name: "Gold loans",
    description:
      "Borrow against your jewellery. We weigh it in front of you and store it until you repay.",
    icon: "gold-loan",
    facts: [
      { label: "Decision", value: "During your branch visit" },
      { label: "Term", value: "1 to 12 months" },
    ],
    chatPrompt: {
      label: "Ask about gold loans",
      message: "I would like to know more about gold loans.",
    },
  },
];
