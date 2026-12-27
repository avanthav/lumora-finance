import type { Branch, SectionCopy } from "@/types/content";

export const branchesSection: SectionCopy = {
  title: "Find a branch",
  description: "Walk in without an appointment, or call ahead to book a time.",
};

const weekdayHours = "Monday to Friday, 8.30 am to 4.30 pm";
const saturdayHours = "Monday to Saturday, 9 am to 3 pm";

export const branches: Branch[] = [
  {
    id: "colombo",
    city: "Colombo",
    address: "00 Placeholder Road, Colombo",
    phone: "011 XXX XXXX",
    hours: weekdayHours,
  },
  {
    id: "kandy",
    city: "Kandy",
    address: "00 Sample Street, Kandy",
    phone: "081 XXX XXXX",
    hours: saturdayHours,
  },
  {
    id: "galle",
    city: "Galle",
    address: "00 Example Lane, Galle",
    phone: "091 XXX XXXX",
    hours: weekdayHours,
  },
  {
    id: "jaffna",
    city: "Jaffna",
    address: "00 Demo Avenue, Jaffna",
    phone: "021 XXX XXXX",
    hours: saturdayHours,
  },
];
