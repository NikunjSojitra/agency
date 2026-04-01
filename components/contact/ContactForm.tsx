"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './ContactForm.module.css';
import { useCursor } from '../cursor/useCursor';

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  budget: z.string().min(1, "Please select a budget"),
  message: z.string().min(20, "Please tell us a bit more (min 20 chars)"),
});

type FormData = z.infer<typeof formSchema>;

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { setCursorState } = useCursor();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, dirtyFields },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <motion.div 
        className={styles.successState}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      >
        <svg className={styles.checkSvg} viewBox="0 0 50 50">
          <motion.path
            fill="none"
            stroke="var(--gold)"
            strokeWidth="2"
            d="M14.1 27.2l7.1 7.2 16.7-16.8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
        </svg>
        <p className={styles.successMessage}>
          Thank you. We&apos;ll be in touch within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.fieldGroup}>
        <div className={styles.field}>
          <label className={styles.label}>Your name</label>
          <input 
            type="text" 
            className={`${styles.input} ${errors.name ? styles.errorInput : ''}`}
            {...register('name')} 
          />
          {errors.name && <span className={styles.errorMsg}>{errors.name.message}</span>}
          {dirtyFields.name && !errors.name && <span className={styles.validCheck}>✓</span>}
        </div>
        
        <div className={styles.field}>
          <label className={styles.label}>Email address</label>
          <input 
            type="email" 
            className={`${styles.input} ${errors.email ? styles.errorInput : ''}`}
            {...register('email')} 
          />
          {errors.email && <span className={styles.errorMsg}>{errors.email.message}</span>}
          {dirtyFields.email && !errors.email && <span className={styles.validCheck}>✓</span>}
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Company (Optional)</label>
        <input 
          type="text" 
          className={styles.input}
          {...register('company')} 
        />
      </div>

      <div className={styles.fieldGroup}>
        <div className={styles.field}>
          <label className={styles.label}>Service needed</label>
          <select 
            className={`${styles.input} ${styles.select} ${errors.service ? styles.errorInput : ''}`}
            {...register('service')}
          >
            <option value="">Select a service</option>
            <option value="brand">Brand & Identity</option>
            <option value="digital">Digital Experience</option>
            <option value="creative">Creative Direction</option>
            <option value="strategy">Strategy & Growth</option>
            <option value="other">Something else</option>
          </select>
          {errors.service && <span className={styles.errorMsg}>{errors.service.message}</span>}
        </div>
        
        <div className={styles.field}>
          <label className={styles.label}>Project budget</label>
          <select 
            className={`${styles.input} ${styles.select} ${errors.budget ? styles.errorInput : ''}`}
            {...register('budget')}
          >
            <option value="">Select a budget</option>
            <option value="under10k">Under $10k</option>
            <option value="10k-30k">$10k – $30k</option>
            <option value="30k-80k">$30k – $80k</option>
            <option value="80k+">$80k+</option>
          </select>
          {errors.budget && <span className={styles.errorMsg}>{errors.budget.message}</span>}
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Tell us more</label>
        <textarea 
          rows={5} 
          className={`${styles.input} ${styles.textarea} ${errors.message ? styles.errorInput : ''}`}
          {...register('message')} 
        />
        {errors.message && <span className={styles.errorMsg}>{errors.message.message}</span>}
        {dirtyFields.message && !errors.message && <span className={styles.validCheck}>✓</span>}
      </div>

      <motion.button
        type="submit"
        className={styles.submitBtn}
        disabled={isSubmitting}
        onMouseEnter={() => setCursorState('hover-btn')}
        onMouseLeave={() => setCursorState('default')}
        whileHover={{ scale: 1.01, filter: 'brightness(1.08)' }}
        whileTap={{ scale: 0.98 }}
      >
        {isSubmitting ? (
          <div className={styles.spinner} />
        ) : (
          'Send Message'
        )}
      </motion.button>
    </form>
  );
}
