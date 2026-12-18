"use client";

import React, { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import styles from './HomeForm.module.css';
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ideaLogo from "@public/assets/logo/idea logo.webp";
import Image from "next/image";
import { buildLeadMessage, submitLead } from "@/lib/leads";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HomeForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: 'Full Stack Video Editing Program',
    classPreference: '',
    age: '',
    gender: '',
    location: ''
  });
  const [isVisible, setIsVisible] = useState(false);
  const [isClosed, setIsClosed] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const sheetSubmittedRef = useRef(false);

  useGSAP(() => {
    const triggerEl = document.querySelector("#workshops");
    if (!triggerEl) return;

    // Reveal form after the 3rd section (WorkshopsStrip)
    ScrollTrigger.create({
      trigger: triggerEl, 
      start: "bottom center", // When bottom of workshops section passes the center
      onEnter: () => {
        if (!isClosed) setIsVisible(true);
      },
      once: true // Only trigger this once
    });
  });

  React.useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isVisible]);

  React.useEffect(() => {
    const handleOpen = () => {
      setIsVisible(true);
      setIsClosed(false);
    };
    window.addEventListener('open-home-form', handleOpen);
    return () => {
      window.removeEventListener('open-home-form', handleOpen);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    setErrorMessage('');

    try {
      const sheetPayload = {
        program: formData.program.trim(),
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        location: formData.location.trim(),
        age: formData.age.trim(),
        gender: formData.gender.trim(),
        message: formData.classPreference ? `Class Preference: ${formData.classPreference}` : '',
      };

      const sheetPromise = sheetSubmittedRef.current
        ? Promise.resolve()
        : fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(sheetPayload),
          })
            .then((res) => {
              if (res.ok) sheetSubmittedRef.current = true;
            })
            .catch((err) => {
              console.warn("Google Sheet submission error:", err);
            });

      await Promise.all([
        submitLead({
          full_name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim() || undefined,
          course_interest: formData.program.trim() || undefined,
          message: buildLeadMessage([
            ['Class Preference', formData.classPreference],
            ['Location', formData.location],
            ['Age', formData.age],
            ['Gender', formData.gender],
          ]),
        }),
        sheetPromise,
      ]);

      sheetSubmittedRef.current = false;
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', program: 'Full Stack Video Editing Program', classPreference: '', age: '', gender: '', location: '' });
    } catch (error: unknown) {
      console.warn("Form submission error:", error);
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again later.');
    }
  };

  if (typeof document === "undefined" || isClosed || !isVisible) return null;

  const formContent = (
    <div className={`${styles.formWrapper} ${isVisible ? styles.visible : ''}`} ref={formRef}>
      <div className={styles.modalBox}>
        {/* Top Left Logo (over the image) */}
        <div className={styles.logoTopLeft}>
          <Image src={ideaLogo} alt="IDEA School Logo" width={32} height={32} style={{ objectFit: "contain" }} />
        </div>

        <div className={styles.leftPane}>
          {isVisible && (
            <Image
              src="/images/DSC00236.JPG"
              alt="Background"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: "cover", objectPosition: "28% center" }}
              priority
            />
          )}
        </div>
        
        <div className={styles.rightPane}>
          <button className={styles.closeBtn} onClick={() => { setIsVisible(false); setIsClosed(true); }} aria-label="Close" disabled={status === 'loading'}>
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>

          <div className={styles.formContainer}>
            {status === 'success' ? (
              <div className={styles.successMessage} role="status">
                <span aria-hidden="true">✓</span>
                <h2>Application received</h2>
                <p>Thanks for applying. We’ve emailed you a confirmation and our admissions team will be in touch.</p>
                <button type="button" className={styles.submitBtn} onClick={() => { setIsVisible(false); setIsClosed(true); }}>Done</button>
              </div>
            ) : <>
              <div className={styles.formHeader}>
                <h2>Take the first step.</h2>
                <p>
                  <span className={styles.headerLine}>Your creative career starts with what you can create.</span>
                  <span className={styles.headerLine}>Apply now for the next IDEA Creative School cohort.</span>
                </p>
              </div>

              <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.inputGroup}>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="name@example.com" 
                  value={formData.email} 
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  required 
                  disabled={status === 'loading'}
                />
              </div>
              <div className={styles.inputGroup}>
                <input 
                  type="text" 
                  id="fullname" 
                  placeholder="Full Name" 
                  value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  required 
                  disabled={status === 'loading'}
                />
              </div>
              <div className={styles.inputGroup}>
                <input 
                  type="tel" 
                  id="phone" 
                  placeholder="Phone Number" 
                  value={formData.phone} 
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  required 
                  disabled={status === 'loading'}
                />
              </div>

              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <input 
                    type="number" 
                    id="age" 
                    placeholder="Age (Optional)" 
                    min="1" 
                    max="120"
                    value={formData.age} 
                    onChange={e => setFormData({...formData, age: e.target.value})}
                    disabled={status === 'loading'}
                  />
                </div>
                <div className={styles.selectGroup}>
                  <select 
                    id="gender" 
                    value={formData.gender} 
                    onChange={e => setFormData({...formData, gender: e.target.value})}
                    disabled={status === 'loading'}
                    style={{ color: formData.gender ? '#0a0a0c' : '#a3a3a3' }}
                  >
                    <option value="" disabled hidden>Select Gender (Optional)</option>
                    <option value="Male" style={{ color: '#0a0a0c' }}>Male</option>
                    <option value="Female" style={{ color: '#0a0a0c' }}>Female</option>
                    <option value="Other" style={{ color: '#0a0a0c' }}>Other</option>
                    <option value="Prefer Not to say" style={{ color: '#0a0a0c' }}>Prefer Not to say</option>
                  </select>
                </div>
              </div>

              <div className={styles.inputGroup}>
                <input 
                  type="text" 
                  id="location" 
                  placeholder="Location (City / State) (Optional)" 
                  value={formData.location} 
                  onChange={e => setFormData({...formData, location: e.target.value})}
                  disabled={status === 'loading'}
                />
              </div>

              <div className={styles.selectGroup}>
                <select 
                  id="classPreference" 
                  value={formData.classPreference} 
                  onChange={e => setFormData({...formData, classPreference: e.target.value})}
                  disabled={status === 'loading'}
                  required
                  style={{ color: formData.classPreference ? '#0a0a0c' : '#a3a3a3' }}
                >
                  <option value="" disabled hidden>Class Preference (Online / Offline) *</option>
                  <option value="Offline Class (Bangalore Studio)" style={{ color: '#0a0a0c' }}>Offline Class (Bangalore Studio)</option>
                  <option value="Online Class (Live Interactive)" style={{ color: '#0a0a0c' }}>Online Class (Live Interactive)</option>
                </select>
              </div>

              <div className={styles.inputGroup}>
                <input 
                  type="text" 
                  id="program" 
                  value="Full Stack Video Editing Program" 
                  readOnly
                  disabled={status === 'loading'}
                />
              </div>

              {status === 'error' && (
                <div style={{ color: '#ef4444', fontSize: '13px', marginTop: '-8px', textAlign: 'center' }}>
                  {errorMessage}
                </div>
              )}

              <button type="submit" className={styles.submitBtn} disabled={status === 'loading'}>
                {status === 'loading' ? 'Submitting...' : 'Submit Application'}
              </button>
              </form>

              <div className={styles.termsText}>
                By clicking continue, you agree to our<br/>
                <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
              </div>
            </>}
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(formContent, document.body);
}
