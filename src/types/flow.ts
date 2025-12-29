export type AdminAuthContextType = {
  isAuthenticated: boolean;
  authenticate: (password: string) => boolean;
  logout: () => void;
};
// FeedbackCard
export interface FeedbackCardProps {
  feedback: Feedback;
  screenName: string;
  onStatusChange?: (feedbackId: string, status: FeedbackStatus) => void;
  isAdminView?: boolean;
}

// ScreenCard
export interface ScreenCardProps {
  screen: Screen;
  feedbackCount: number;
  onClick?: () => void;
}

// StepCard
export interface StepCardProps {
  step: Step;
  active: boolean;
  onClick: () => void;
}

// StepDetails
export interface StepDetailsProps {
  step: Step | null;
  onUpdate: (step: Step) => void;
}

// Suggestions
export interface SuggestionsProps {
  step: Step | null;
}
export type Step = {
  icon: string;
  title: string;
  description: string;
  completionTime?: string;
  issues: string[];
};
export type Screen = {
  id: string;
  name: string;
  description: string;
};

export type FeedbackType = "confusing" | "too_many_steps" | "slow" | "missing_feature" | "other";
export type FeedbackPriority = "low" | "medium" | "high";
export type FeedbackStatus = "pending" | "in_review" | "addressed";

export type Feedback = {
  id: string;
  screenId: string;
  type: FeedbackType;
  priority: FeedbackPriority;
  text: string;
  featureSuggestion?: string;
  createdAt: string;
  deleteReason?: string;
  status?: FeedbackStatus;
  screenshot?: string;
  screenUrl?: string;
};

export type FeedbackContextType = {
  screens: Screen[];
  feedback: Feedback[];
  deletedFeedback: Feedback[];
  addScreen: (name: string, description: string) => void;
  deleteScreen: (id: string) => void;
  deleteFeedback: (id: string, reason: string) => void;
  addFeedback: (screenId: string, type: FeedbackType, priority: FeedbackPriority, text: string, featureSuggestion?: string, screenshot?: string, screenUrl?: string) => void;
  updateFeedbackStatus: (id: string, status: FeedbackStatus) => void;
  removeDeletedFeedback: (id: string) => void;
  editScreen: (id: string, name: string, description: string) => void;
  unseenUpdates: string[];
  markAllUpdatesSeen: () => void;
};
