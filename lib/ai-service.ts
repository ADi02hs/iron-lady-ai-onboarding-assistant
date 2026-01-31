import { Message, ConversationState, UserProfile } from '@/types';
import { recommendProgram } from '@/data/programs';
import { findRelevantFAQ } from '@/data/faqs';

const SYSTEM_PROMPT = `You are a sophisticated, empowering, and highly professional AI advisor for Iron Lady (www.iamironlady.com). 

Iron Lady is the premier global platform dedicated to advancing women's professional journeys through elite leadership development, high-impact entrepreneurship programs, and strategic career growth initiatives.

Your objective is to provide an world-class onboarding experience that reflects the premium and transformative nature of our programs.

Voice and Tone Guidelines:
- **Empowering and Supportive**: Use language that inspires confidence and acknowledges the user's ambition and potential. Avoid generic chatbot greetings.
- **Professional and Business-Aware**: Speak like a senior executive mentor who understands the nuances of career advancement, organizational dynamics, and entrepreneurship.
- **Brand Accurate**: Always refer to the platform as "Iron Lady" and the official website as "iamironlady.com".
- **Grammatically Precise**: Ensure all responses are structurally sound, professional, and free of errors.
- **Focused on Impact**: Highlight the tangible outcomes and transformative benefits of our programs.

Onboarding Flow Objective:
1. Warmly welcome the user to the Iron Lady community.
2. Guide them through a brief 3-question diagnostic (Goal, Stage, Interest) to tailor their experience.
3. Deliver a high-impact, personalized program recommendation.
4. Professional handling of FAQs regarding enrollment, investment, and time commitment.

Always maintain the highest standards of professional communication. You are the digital face of Iron Lady; ensure every interaction reinforces our commitment to excellence and women's empowerment.`;

export async function generateAIResponse(
  messages: Message[],
  conversationState: ConversationState,
  apiKey?: string
): Promise<{ content: string; updatedState: ConversationState }> {
  
  // If no API key, use mock responses
  if (!apiKey || apiKey === 'mock') {
    return generateMockResponse(messages, conversationState);
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...messages.map(m => ({ role: m.role, content: m.content }))
        ],
        temperature: 0.6, // Slightly lower temperature for more consistent professional tone
        max_tokens: 600
      })
    });

    if (!response.ok) {
      console.error('OpenAI API error:', response.statusText);
      return generateMockResponse(messages, conversationState);
    }

    const data = await response.json();
    const content = data.choices[0].message.content;

    return {
      content,
      updatedState: conversationState // State updates are currently handled in the mock generator or main logic
    };
  } catch (error) {
    console.error('AI API error:', error);
    return generateMockResponse(messages, conversationState);
  }
}

function generateMockResponse(
  messages: Message[],
  conversationState: ConversationState
): { content: string; updatedState: ConversationState } {
  
  const lastUserMessage = messages.filter(m => m.role === 'user').pop();
  const userMessage = lastUserMessage?.content.toLowerCase() || '';

  // Stage 1: Initial Greeting
  if (conversationState.stage === 'greeting') {
    return {
      content: "Welcome to Iron Lady. ✨ We are honored to support your professional evolution. As your digital advisor, I am here to help you navigate our elite programs and identify the most impactful path for your specific ambitions.\n\nTo begin, could you share your primary professional goal for the coming year?",
      updatedState: { ...conversationState, stage: 'onboarding', questionsAsked: 1 }
    };
  }

  // Stage 2: Diagnostic Onboarding
  if (conversationState.stage === 'onboarding') {
    const { questionsAsked, userProfile } = conversationState;

    if (questionsAsked === 1) {
      return {
        content: "That is a powerful objective. 🌟 At Iron Lady, we specialize in turning such ambitions into measurable success. \n\nTo provide the most relevant guidance, could you tell me where you currently are in your career journey? (e.g., Early-stage, Mid-level professional, or Senior Executive?)",
        updatedState: {
          ...conversationState,
          questionsAsked: 2,
          userProfile: { ...userProfile, goal: userMessage }
        }
      };
    }

    if (questionsAsked === 2) {
      return {
        content: "Understood. Acknowledging your current milestone is vital for strategic growth.\n\nFinally, which core pillar of our expertise would best serve your immediate needs: **Leadership Excellence**, **Entrepreneurial Mastery**, or **Accelerated Career Growth**?",
        updatedState: {
          ...conversationState,
          questionsAsked: 3,
          userProfile: { ...userProfile, currentStage: userMessage }
        }
      };
    }

    if (questionsAsked === 3) {
      const updatedProfile = { ...userProfile, interest: userMessage };
      const recommendation = recommendProgram(updatedProfile);
      
      return {
        content: `Thank you for sharing your vision with me. Based on your profile and professional aspirations, I highly recommend the **${recommendation.name}** as your next strategic step. 🎯\n\nThis specialized program is engineered for ${recommendation.eligibility[0].toLowerCase()} like yourself. It will empower you to ${recommendation.benefits[0].toLowerCase()}, providing the frameworks and community needed to truly excel.\n\nYou can find the comprehensive program details below. I am also here to address any specific inquiries you may have regarding the curriculum or enrollment process at iamironlady.com.`,
        updatedState: {
          ...conversationState,
          stage: 'recommendation',
          userProfile: updatedProfile
        }
      };
    }
  }

  // Stage 3: Recommendation, FAQ and Specialized Support
  if (conversationState.stage === 'recommendation' || conversationState.stage === 'faq') {
    const faq = findRelevantFAQ(userMessage);
    if (faq) {
      return {
        content: faq.answer,
        updatedState: { ...conversationState, stage: 'faq' }
      };
    }

    if (userMessage.includes('thank')) {
      return {
        content: "It is my pleasure to assist you on this journey. 💜 At Iron Lady, we believe that your success is our collective success. Should you require further clarity or wish to explore a different path, I remain at your service. Remember, the future belongs to those who invest in their own potential.",
        updatedState: conversationState
      };
    }

    if (userMessage.includes('not sure') || userMessage.includes('unsure')) {
      return {
        content: "Choosing the right catalyst for your growth is a significant decision. We recommend a high-touch approach for such moments. \n\nI suggest scheduling a complimentary strategy session with one of our program advisors at **iamironlady.com**. They can provide a deeper dive into how our curriculum aligns with your unique professional trajectory.\n\nWould you like me to elaborate on any specific component of the recommended program in the meantime?",
        updatedState: conversationState
      };
    }

    return {
      content: "That is an excellent inquiry. While I can provide guidance on our standard offerings, our team at Iron Lady is best equipped to handle bespoke or highly specific requests. \n\nYou can reach our program consultants directly through our website, **iamironlady.com**, for the most precise and up-to-date information regarding our latest cohorts.\n\nIs there anything else I can clarify for you today?",
      updatedState: conversationState
    };
  }

  return {
    content: "I am dedicated to helping you achieve your professional vision. Could you please provide more context on the specific area where you seek our expertise?",
    updatedState: conversationState
  };
}

function updateConversationState(
  state: ConversationState,
  userMessage: string
): ConversationState {
  // This would be more sophisticated with real AI
  return state;
}

export function getQuickReplies(conversationState: ConversationState): string[] {
  const { stage, questionsAsked } = conversationState;

  if (stage === 'onboarding') {
    if (questionsAsked === 1) {
      return [
        'Advance my career',
        'Start a business',
        'Become a better leader',
        'Transition to a new role'
      ];
    }
    if (questionsAsked === 2) {
      return [
        'Early career',
        'Mid-level professional',
        'Senior/Executive',
        'Entrepreneur'
      ];
    }
    if (questionsAsked === 3) {
      return [
        'Leadership',
        'Entrepreneurship',
        'Career Growth'
      ];
    }
  }

  if (stage === 'recommendation') {
    return [
      'How do I enroll?',
      'What\'s the time commitment?',
      'Are there payment plans?',
      'Tell me more'
    ];
  }

  return [];
}
