export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  programRecommendation?: Program;
}

export interface Program {
  id: string;
  name: string;
  category: 'leadership' | 'entrepreneurship' | 'career-growth';
  description: string;
  benefits: string[];
  duration: string;
  eligibility: string[];
  price: string;
  enrollmentLink: string;
}

export interface UserProfile {
  goal?: string;
  currentStage?: string;
  interest?: string;
}

export interface ConversationState {
  stage: 'greeting' | 'onboarding' | 'recommendation' | 'faq';
  questionsAsked: number;
  userProfile: UserProfile;
}
