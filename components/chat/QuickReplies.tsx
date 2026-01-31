import React from 'react';
import Button from '@/components/ui/Button';
import styles from './QuickReplies.module.css';

interface QuickRepliesProps {
  options: string[];
  onSelect: (option: string) => void;
}

export default function QuickReplies({ options, onSelect }: QuickRepliesProps) {
  if (options.length === 0) return null;

  return (
    <div className={styles.quickReplies}>
      <p className={styles.label}>Quick replies:</p>
      <div className={styles.options}>
        {options.map((option, index) => (
          <Button
            key={index}
            variant="secondary"
            size="sm"
            onClick={() => onSelect(option)}
            className={styles.option}
          >
            {option}
          </Button>
        ))}
      </div>
    </div>
  );
}
