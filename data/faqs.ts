export const faqs = [
  {
    question: 'How do I enroll in a program?',
    answer: 'Enrollment is simple! Visit the program page, fill out the application form, and our team will reach out within 24-48 hours to discuss your goals and confirm your spot.'
  },
  {
    question: 'What is the time commitment?',
    answer: 'Most programs require 3-5 hours per week, including live sessions, self-paced learning, and peer collaboration. We design our programs to fit into busy professional schedules.'
  },
  {
    question: 'Are there payment plans available?',
    answer: 'Yes! We offer flexible payment plans and early-bird discounts. Contact our team to discuss options that work for your budget.'
  },
  {
    question: 'Can I get a refund?',
    answer: 'We offer a 14-day money-back guarantee if you\'re not satisfied with the program. Your success and satisfaction are our priorities.'
  },
  {
    question: 'Do you offer scholarships?',
    answer: 'Yes, we offer need-based scholarships and diversity fellowships. Applications are reviewed quarterly. Visit our scholarship page for more details.'
  },
  {
    question: 'What makes Iron Lady different?',
    answer: 'Iron Lady is built by women, for women. We understand the unique challenges women face in leadership and entrepreneurship. Our programs combine expert coaching, proven frameworks, and a supportive community of ambitious women.'
  },
  {
    question: 'Will I get a certificate?',
    answer: 'Yes! Upon successful completion, you\'ll receive a certificate of completion that you can add to your LinkedIn profile and resume.'
  },
  {
    question: 'Can I join if I\'m not based in the US?',
    answer: 'Absolutely! Our programs are virtual and designed for women worldwide. We have participants from over 40 countries.'
  },
  {
    question: 'What if I miss a live session?',
    answer: 'All live sessions are recorded and available for replay. You\'ll never miss important content, though we encourage live participation for the best experience.'
  },
  {
    question: 'How do I know which program is right for me?',
    answer: 'That\'s what I\'m here to help with! Based on our conversation, I can recommend the best program for your goals. You can also schedule a free consultation call with our team.'
  }
];

export function findRelevantFAQ(query: string): typeof faqs[0] | null {
  const queryLower = query.toLowerCase();
  
  for (const faq of faqs) {
    const questionLower = faq.question.toLowerCase();
    const answerLower = faq.answer.toLowerCase();
    
    // Check if query contains key terms from the FAQ
    if (queryLower.includes('enroll') && questionLower.includes('enroll')) return faq;
    if (queryLower.includes('time') && questionLower.includes('time')) return faq;
    if (queryLower.includes('payment') && questionLower.includes('payment')) return faq;
    if (queryLower.includes('refund') && questionLower.includes('refund')) return faq;
    if (queryLower.includes('scholarship') && questionLower.includes('scholarship')) return faq;
    if (queryLower.includes('different') && questionLower.includes('different')) return faq;
    if (queryLower.includes('certificate') && questionLower.includes('certificate')) return faq;
    if (queryLower.includes('international') && questionLower.includes('based')) return faq;
    if (queryLower.includes('miss') && questionLower.includes('miss')) return faq;
    if (queryLower.includes('which program') && questionLower.includes('which program')) return faq;
  }
  
  return null;
}
