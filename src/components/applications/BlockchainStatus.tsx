'use client';

import { useState, useEffect } from 'react';
import styles from './BlockchainStatus.module.css';

interface Transaction {
  id: string;
  type: 'work_submit' | 'payment' | 'vault_init';
  status: 'pending' | 'confirmed' | 'failed';
  amount?: number;
  timestamp: Date;
}

export default function BlockchainStatus() {
  const [connected, setConnected] = useState(true);
  const [blockHeight, setBlockHeight] = useState(234567890);
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '5Kx7...m9Tn',
      type: 'work_submit',
      status: 'confirmed',
      timestamp: new Date(Date.now() - 300000),
    },
    {
      id: '8Qp2...x4Yz',
      type: 'payment',
      status: 'confirmed',
      amount: 45.50,
      timestamp: new Date(Date.now() - 600000),
    },
    {
      id: '2Mv9...k7Wp',
      type: 'work_submit',
      status: 'pending',
      timestamp: new Date(),
    },
  ]);

  // Simulate block height updates
  useEffect(() => {
    const interval = setInterval(() => {
      setBlockHeight(prev => prev + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return styles.statusConfirmed;
      case 'pending': return styles.statusPending;
      case 'failed': return styles.statusFailed;
      default: return '';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'work_submit': return 'WORK SUBMIT';
      case 'payment': return 'PAYMENT';
      case 'vault_init': return 'VAULT INIT';
      default: return type.toUpperCase();
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.prompt}>$</span>
        <span className={styles.command}>loggerheads blockchain --status</span>
      </div>

      <div className={styles.output}>
        {/* Network Status */}
        <div className={styles.section}>
          <div className={styles.sectionTitle}># NETWORK STATUS</div>

          <div className={styles.line}>
            <span className={styles.label}>Network:</span>
            <span className={styles.value}>Solana Devnet</span>
          </div>

          <div className={styles.line}>
            <span className={styles.label}>Status:</span>
            <span className={connected ? styles.statusConnected : styles.statusDisconnected}>
              {connected ? '● CONNECTED' : '○ DISCONNECTED'}
            </span>
          </div>

          <div className={styles.line}>
            <span className={styles.label}>Block Height:</span>
            <span className={styles.blockHeight}>{blockHeight.toLocaleString()}</span>
          </div>

          <div className={styles.line}>
            <span className={styles.label}>RPC Endpoint:</span>
            <span className={styles.endpoint}>https://api.devnet.solana.com</span>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className={styles.section}>
          <div className={styles.sectionTitle}># RECENT TRANSACTIONS</div>

          <div className={styles.transactions}>
            {transactions.map((tx) => (
              <div key={tx.id} className={styles.transaction}>
                <div className={styles.txHeader}>
                  <span className={styles.txId}>{tx.id}</span>
                  <span className={getStatusColor(tx.status)}>
                    {tx.status.toUpperCase()}
                  </span>
                </div>
                <div className={styles.txDetails}>
                  <span className={styles.txType}>{getTypeLabel(tx.type)}</span>
                  {tx.amount && (
                    <span className={styles.txAmount}>{tx.amount} USDC</span>
                  )}
                  <span className={styles.txTime}>{formatTime(tx.timestamp)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className={styles.section}>
          <div className={styles.sectionTitle}># STATISTICS</div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Total Submitted:</span>
              <span className={styles.statValue}>127 sessions</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Total Earned:</span>
              <span className={styles.statValue}>6,350 USDC</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Success Rate:</span>
              <span className={styles.statValue}>99.2%</span>
            </div>
          </div>
        </div>

        {/* Terminal Cursor */}
        <div className={styles.cursor}>
          <span className={styles.prompt}>$</span>
          <span className={styles.cursorBlink}>▋</span>
        </div>
      </div>
    </div>
  );
}
