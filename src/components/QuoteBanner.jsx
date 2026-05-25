import { useState, useEffect, useRef } from 'react';
import { quotes, createShuffledQueue } from '../data/quotes';

const INTERVAL_MS = 5 * 60 * 1000; // 5 minutes

export default function QuoteBanner() {
  const queueRef = useRef([]);
  const indexRef = useRef(0);
  const [current, setCurrent] = useState(null);
  const [visible, setVisible] = useState(true);

  function nextQuote() {
    if (indexRef.current >= queueRef.current.length) {
      queueRef.current = createShuffledQueue();
      indexRef.current = 0;
    }
    const q = queueRef.current[indexRef.current];
    indexRef.current += 1;
    return q;
  }

  useEffect(() => {
    queueRef.current = createShuffledQueue();
    indexRef.current = 0;
    setCurrent(nextQuote());

    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrent(nextQuote());
        setVisible(true);
      }, 600);
    }, INTERVAL_MS);

    return () => clearInterval(interval);
  }, []);

  if (!current) return null;

  return (
    <div className="quote-banner">
      <div className={`quote-content ${visible ? 'quote-visible' : 'quote-hidden'}`}>
        <span className="quote-icon">✦</span>
        <blockquote className="quote-text">"{current.text}"</blockquote>
        <cite className="quote-author">— {current.author}</cite>
        <span className="quote-icon">✦</span>
      </div>
    </div>
  );
}
