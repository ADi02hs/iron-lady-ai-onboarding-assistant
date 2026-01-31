'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Message, ConversationState } from '@/types';
import { generateAIResponse, getQuickReplies } from '@/lib/ai-service';
import { recommendProgram } from '@/data/programs';
import ChatMessage from '@/components/chat/ChatMessage';
import ChatInput from '@/components/chat/ChatInput';
import QuickReplies from '@/components/chat/QuickReplies';
import styles from './page.module.css';

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [conversationState, setConversationState] = useState<ConversationState>({
    stage: 'greeting',
    questionsAsked: 0,
    userProfile: {}
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Send initial greeting
    const sendGreeting = async () => {
      const { content, updatedState } = await generateAIResponse([], conversationState, 'mock');
      
      const greetingMessage: Message = {
        id: '1',
        role: 'assistant',
        content,
        timestamp: new Date()
      };
      
      setMessages([greetingMessage]);
      setConversationState(updatedState);
    };

    sendGreeting();
  }, []);

  const handleSendMessage = async (content: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    // Generate AI response
    const allMessages = [...messages, userMessage];
    const { content: aiContent, updatedState } = await generateAIResponse(
      allMessages,
      conversationState,
      process.env.NEXT_PUBLIC_OPENAI_API_KEY || 'mock'
    );

    // Check if we should include a program recommendation
    let programRecommendation = undefined;
    if (updatedState.stage === 'recommendation' && conversationState.stage === 'onboarding') {
      programRecommendation = recommendProgram(updatedState.userProfile);
    }

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: aiContent,
      timestamp: new Date(),
      programRecommendation
    };

    setMessages(prev => [...prev, assistantMessage]);
    setConversationState(updatedState);
    setIsLoading(false);
  };

  const quickReplies = getQuickReplies(conversationState);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.logo}>
            <span className={styles.logoIcon}>✨</span>
            Iron Lady AI
          </h1>
          <p className={styles.tagline}>Your Personal Program Guide</p>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.chatContainer}>
          <div className={styles.messagesContainer}>
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {isLoading && (
              <div className={styles.loadingIndicator}>
                <div className={styles.typingDots}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className={styles.inputContainer}>
            {quickReplies.length > 0 && (
              <QuickReplies options={quickReplies} onSelect={handleSendMessage} />
            )}
            <ChatInput onSend={handleSendMessage} isLoading={isLoading} />
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <p>
          Powered by Iron Lady |{' '}
          <a href="https://www.iamironlady.com" target="_blank" rel="noopener noreferrer">
            www.iamironlady.com
          </a>
        </p>
      </footer>
    </div>
  );
}
