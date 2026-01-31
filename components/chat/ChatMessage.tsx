import React from 'react';
import { Message } from '@/types';
import styles from './ChatMessage.module.css';
import ProgramCard from './ProgramCard';

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';
  
  return (
    <div className={`${styles.messageWrapper} ${isUser ? styles.user : styles.assistant}`}>
      <div className={styles.message}>
        {!isUser && (
          <div className={styles.avatar}>
            <span className={styles.avatarIcon}>✨</span>
          </div>
        )}
        <div className={styles.content}>
          <div className={styles.bubble}>
            {message.content}
          </div>
          {message.programRecommendation && (
            <div className={styles.recommendation}>
              <ProgramCard program={message.programRecommendation} />
            </div>
          )}
        </div>
        {isUser && (
          <div className={`${styles.avatar} ${styles.userAvatar}`}>
            <span className={styles.avatarIcon}>👤</span>
          </div>
        )}
      </div>
    </div>
  );
}
