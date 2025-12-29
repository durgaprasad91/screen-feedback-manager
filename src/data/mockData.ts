
import { Screen, Feedback } from "@/types/flow";

export const INITIAL_SCREENS: Screen[] = [
  {
    id: "1",
    name: "Login",
    description: "Email and password authentication",
  },
  {
    id: "2",
    name: "OTP Verification",
    description: "Two-factor authentication",
  },
  {
    id: "3",
    name: "Profile Setup",
    description: "Complete your profile information",
  },
  {
    id: "4",
    name: "Payment Method",
    description: "Add payment information",
  },
  {
    id: "5",
    name: "Dashboard",
    description: "Main application interface",
  },
];

export const INITIAL_FEEDBACK: Feedback[] = [
  {
    id: "f1",
    screenId: "1",
    type: "confusing",
    priority: "high",
    text: "The reset password link is hard to find",
    createdAt: new Date().toISOString(),
    status: "pending",
  },
  {
    id: "f2",
    screenId: "2",
    type: "too_many_steps",
    priority: "medium",
    text: "Why do I need to verify twice?",
    createdAt: new Date().toISOString(),
    status: "pending",
  },
];
