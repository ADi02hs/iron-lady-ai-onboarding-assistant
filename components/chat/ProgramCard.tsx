import React from 'react';
import { Program } from '@/types';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import styles from './ProgramCard.module.css';

interface ProgramCardProps {
  program: Program;
}

export default function ProgramCard({ program }: ProgramCardProps) {
  return (
    <Card variant="glass" className={styles.programCard}>
      <div className={styles.header}>
        <div className={styles.category}>{program.category.replace('-', ' ')}</div>
        <h3 className={styles.title}>{program.name}</h3>
      </div>
      
      <p className={styles.description}>{program.description}</p>
      
      <div className={styles.benefits}>
        <h4 className={styles.benefitsTitle}>What You'll Gain:</h4>
        <ul className={styles.benefitsList}>
          {program.benefits.slice(0, 3).map((benefit, index) => (
            <li key={index} className={styles.benefit}>
              <span className={styles.checkmark}>✓</span>
              {benefit}
            </li>
          ))}
        </ul>
      </div>
      
      <div className={styles.details}>
        <div className={styles.detail}>
          <span className={styles.detailLabel}>Duration:</span>
          <span className={styles.detailValue}>{program.duration}</span>
        </div>
        <div className={styles.detail}>
          <span className={styles.detailLabel}>Investment:</span>
          <span className={styles.detailValue}>{program.price}</span>
        </div>
      </div>
      
      <Button 
        variant="primary" 
        className={styles.enrollButton}
        onClick={() => window.open(program.enrollmentLink, '_blank')}
      >
        Learn More & Enroll
      </Button>
    </Card>
  );
}
