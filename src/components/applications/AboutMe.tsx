'use client';

import { useState, useEffect } from 'react';
import styles from './AboutMe.module.css';

export default function AboutMe() {
  const [currentLine, setCurrentLine] = useState(0);

  const lines = [
    '> Initializing loggerheads...',
    '> Loading blockchain modules...',
    '> Connecting to Solana network...',
    '> System ready.',
    '',
  ];

  useEffect(() => {
    if (currentLine < lines.length) {
      const timer = setTimeout(() => {
        setCurrentLine(currentLine + 1);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [currentLine, lines.length]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.prompt}>$</span>
        <span className={styles.command}>loggerheads --about</span>
      </div>

      <div className={styles.output}>
        {/* Terminal Boot Animation */}
        <div className={styles.bootLines}>
          {lines.slice(0, currentLine).map((line, index) => (
            <div key={index} className={styles.bootLine}>
              {line}
            </div>
          ))}
        </div>

        {currentLine >= lines.length && (
          <div className={styles.content}>
            {/* Hero Section */}
            <div className={styles.hero}>
              <h1 className={styles.title}>LOGGERHEADS</h1>
              <p className={styles.subtitle}>
                Blockchain-Powered Work Tracking with Automated Payments
              </p>
            </div>

            {/* Features */}
            <div className={styles.section}>
              <div className={styles.sectionTitle}># FEATURES</div>

              <div className={styles.featureList}>
                <div className={styles.feature}>
                  <span className={styles.featureIcon}>⏱</span>
                  <div>
                    <div className={styles.featureName}>Automated Time Tracking</div>
                    <div className={styles.featureDesc}>
                      Track work hours automatically in the terminal
                    </div>
                  </div>
                </div>

                <div className={styles.feature}>
                  <span className={styles.featureIcon}>⛓</span>
                  <div>
                    <div className={styles.featureName}>Blockchain Verification</div>
                    <div className={styles.featureDesc}>
                      Submit work sessions to Solana blockchain
                    </div>
                  </div>
                </div>

                <div className={styles.feature}>
                  <span className={styles.featureIcon}>💰</span>
                  <div>
                    <div className={styles.featureName}>Automated USDC Payments</div>
                    <div className={styles.featureDesc}>
                      Earn USDC when you hit your targets
                    </div>
                  </div>
                </div>

                <div className={styles.feature}>
                  <span className={styles.featureIcon}>🔒</span>
                  <div>
                    <div className={styles.featureName}>Secure Vault System</div>
                    <div className={styles.featureDesc}>
                      Your earnings locked in blockchain-based vault
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* How It Works */}
            <div className={styles.section}>
              <div className={styles.sectionTitle}># HOW IT WORKS</div>

              <div className={styles.steps}>
                <div className={styles.step}>
                  <span className={styles.stepNumber}>1</span>
                  <span className={styles.stepText}>Initialize your work vault</span>
                </div>
                <div className={styles.step}>
                  <span className={styles.stepNumber}>2</span>
                  <span className={styles.stepText}>Start tracking your work session</span>
                </div>
                <div className={styles.step}>
                  <span className={styles.stepNumber}>3</span>
                  <span className={styles.stepText}>Submit hours to Solana blockchain</span>
                </div>
                <div className={styles.step}>
                  <span className={styles.stepNumber}>4</span>
                  <span className={styles.stepText}>Receive USDC when targets met</span>
                </div>
              </div>
            </div>

            {/* Installation CTA */}
            <div className={styles.section}>
              <div className={styles.sectionTitle}># GET STARTED</div>

              <div className={styles.codeBlock}>
                <div className={styles.codeLine}>
                  <span className={styles.prompt}>$</span> npm install -g loggerheads
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.prompt}>$</span> loggerheads init
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.prompt}>$</span> loggerheads start
                </div>
              </div>

              <div className={styles.note}>
                Built for developers who want transparent, blockchain-verified work tracking
              </div>
            </div>
          </div>
        )}

        {/* Terminal Cursor */}
        {currentLine >= lines.length && (
          <div className={styles.cursor}>
            <span className={styles.prompt}>$</span>
            <span className={styles.cursorBlink}>▋</span>
          </div>
        )}
      </div>
    </div>
  );
}
