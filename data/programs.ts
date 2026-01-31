import { Program } from '@/types';

export const programs: Program[] = [
  {
    id: 'leadership-accelerator',
    name: 'Leadership Accelerator Program',
    category: 'leadership',
    description: 'Transform into a confident, influential leader who inspires teams and drives organizational change. This comprehensive program equips you with advanced leadership frameworks, emotional intelligence, and strategic decision-making skills.',
    benefits: [
      'Master executive presence and communication',
      'Develop strategic thinking and vision-setting abilities',
      'Build high-performing teams and foster collaboration',
      'Navigate organizational politics with confidence',
      'Create lasting impact as a change leader'
    ],
    duration: '12 weeks',
    eligibility: [
      'Mid to senior-level professionals',
      'Aspiring leaders and managers',
      'Women seeking C-suite positions'
    ],
    price: 'Contact for pricing',
    enrollmentLink: 'https://www.iamironlady.com/leadership-accelerator'
  },
  {
    id: 'entrepreneur-launchpad',
    name: 'Entrepreneur Launchpad',
    category: 'entrepreneurship',
    description: 'Turn your business idea into reality with expert guidance, proven frameworks, and a supportive community of women entrepreneurs. From ideation to launch, we provide the tools and mentorship you need to succeed.',
    benefits: [
      'Validate your business idea and find product-market fit',
      'Create a comprehensive business plan and financial model',
      'Master fundraising and pitch strategies',
      'Build your brand and marketing foundation',
      'Access investor networks and mentorship'
    ],
    duration: '16 weeks',
    eligibility: [
      'Aspiring women entrepreneurs',
      'Early-stage founders (pre-seed to seed)',
      'Professionals transitioning to entrepreneurship'
    ],
    price: 'Contact for pricing',
    enrollmentLink: 'https://www.iamironlady.com/entrepreneur-launchpad'
  },
  {
    id: 'career-breakthrough',
    name: 'Career Breakthrough Intensive',
    category: 'career-growth',
    description: 'Accelerate your career growth with personalized coaching, skill development, and strategic career planning. Whether you\'re seeking a promotion, career pivot, or re-entry, this program empowers you to achieve your professional goals.',
    benefits: [
      'Clarify your career vision and create a roadmap',
      'Develop in-demand skills and certifications',
      'Master salary negotiation and personal branding',
      'Build a powerful professional network',
      'Overcome imposter syndrome and limiting beliefs'
    ],
    duration: '8 weeks',
    eligibility: [
      'Women professionals at any career stage',
      'Career pivoters and returners',
      'Those seeking promotions or new opportunities'
    ],
    price: 'Contact for pricing',
    enrollmentLink: 'https://www.iamironlady.com/career-breakthrough'
  },
  {
    id: 'executive-coaching',
    name: 'Executive Coaching Program',
    category: 'leadership',
    description: 'One-on-one personalized coaching for senior executives and C-suite leaders. Elevate your leadership impact, navigate complex challenges, and achieve your most ambitious professional goals.',
    benefits: [
      'Personalized 1:1 coaching with experienced executives',
      'Strategic guidance for complex leadership challenges',
      'Enhanced executive presence and influence',
      'Work-life integration strategies',
      'Confidential space for growth and reflection'
    ],
    duration: '6 months',
    eligibility: [
      'C-suite executives and senior leaders',
      'Board members and advisors',
      'High-potential leaders'
    ],
    price: 'Premium - Contact for details',
    enrollmentLink: 'https://www.iamironlady.com/executive-coaching'
  },
  {
    id: 'women-in-tech',
    name: 'Women in Tech Leadership',
    category: 'career-growth',
    description: 'Designed specifically for women in technology roles, this program addresses the unique challenges of the tech industry while building leadership skills, technical confidence, and career advancement strategies.',
    benefits: [
      'Navigate tech industry dynamics and culture',
      'Build technical leadership credibility',
      'Develop strategic thinking for tech roles',
      'Create inclusive team environments',
      'Access tech industry mentors and networks'
    ],
    duration: '10 weeks',
    eligibility: [
      'Women in technical roles (engineering, product, data)',
      'Tech managers and leaders',
      'Women transitioning into tech leadership'
    ],
    price: 'Contact for pricing',
    enrollmentLink: 'https://www.iamironlady.com/women-in-tech'
  }
];

export function getProgramsByCategory(category: Program['category']): Program[] {
  return programs.filter(p => p.category === category);
}

export function getProgramById(id: string): Program | undefined {
  return programs.find(p => p.id === id);
}

export function recommendProgram(userProfile: { goal?: string; currentStage?: string; interest?: string }): Program {
  const { goal, currentStage, interest } = userProfile;
  
  // Simple recommendation logic based on user responses
  const goalLower = goal?.toLowerCase() || '';
  const stageLower = currentStage?.toLowerCase() || '';
  const interestLower = interest?.toLowerCase() || '';
  
  // Entrepreneurship signals
  if (goalLower.includes('business') || goalLower.includes('startup') || 
      goalLower.includes('entrepreneur') || interestLower.includes('entrepreneur')) {
    return programs.find(p => p.id === 'entrepreneur-launchpad')!;
  }
  
  // Executive/Senior leadership signals
  if (stageLower.includes('executive') || stageLower.includes('c-suite') || 
      stageLower.includes('senior') || goalLower.includes('executive')) {
    return programs.find(p => p.id === 'executive-coaching')!;
  }
  
  // Tech-specific signals
  if (interestLower.includes('tech') || goalLower.includes('tech') || 
      stageLower.includes('engineer') || stageLower.includes('product')) {
    return programs.find(p => p.id === 'women-in-tech')!;
  }
  
  // Leadership signals
  if (goalLower.includes('lead') || goalLower.includes('manage') || 
      interestLower.includes('leadership')) {
    return programs.find(p => p.id === 'leadership-accelerator')!;
  }
  
  // Career growth/transition signals
  if (goalLower.includes('career') || goalLower.includes('promotion') || 
      goalLower.includes('transition') || stageLower.includes('mid')) {
    return programs.find(p => p.id === 'career-breakthrough')!;
  }
  
  // Default to career breakthrough for general cases
  return programs.find(p => p.id === 'career-breakthrough')!;
}
