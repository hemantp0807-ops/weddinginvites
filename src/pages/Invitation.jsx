import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import "./Invitation.css";

function Block({ animated, className, children }) {
  if (!animated) return <section className={className}>{children}</section>;
  return (
    <motion.section className={className} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9 }}>{children}</motion.section>
  );
}

function Countdown({ date }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const left = Date.parse(date) - now;
  if (!(left > 0)) return null;
  const units = [["days", 86400000, Infinity], ["hours", 3600000, 24], ["minutes", 60000, 60], ["seconds", 1000, 60]];
  return <div className="countdown">{units.map(([name, ms, mod]) => <span key={name}><b>{Math.floor(left / ms) % mod}</b>{name}</span>)}</div>;
}

export function Petals() {
  return (
        <div className="petals" aria-hidden="true">
          {Array.from({ length: 14 }, (_, i) => (
            <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `-${i * 1.3}s`, animationDuration: `${9 + (i % 5) * 2}s` }} />
          ))}
        </div>
  );
}

export function Sheet({ d, animated, innerRef }) {
  const { details, functions } = d;
  return (
    <div className="sheet" ref={innerRef} style={{ background: d.color, color: d.accent }}>
      <Block animated={animated} className="sheet-cover">
        <p>॥ श्री गणेशाय नमः ॥</p>
        <p>Together with their families</p>
        <h1>{details.bride}<span>&amp;</span>{details.groom}</h1>
        <h2>{details.date}</h2>
        <p>{details.venue}</p>
      </Block>
      <Block animated={animated} className="sheet-message"><p>{details.message}</p>{animated && <Countdown date={details.date} />}</Block>
      {functions.map((f) => (
        <Block animated={animated} className="sheet-event" key={f.id}>
          <h3>{f.name}</h3>
          <p>{[f.date, f.time].filter(Boolean).join(", ")}</p>
          <p>{f.venue}</p>
          {animated && f.venue && (
            <a href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(f.venue)}
              target="_blank" rel="noreferrer">Open in Maps</a>
          )}
        </Block>
      ))}
      <Block animated={animated} className="sheet-end"><p>We look forward to celebrating with you.</p></Block>
    </div>
  );
}

export function InvitationView({ d, onClose }) {
  const [open, setOpen] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const [playing, setPlaying] = useState(false);
  const box = useRef(null);
  const audio = useRef(null);

  useEffect(() => {
    if (!scrolling) return;
    const el = box.current;
    let frame, last, top = el.scrollTop;
    const step = (now) => {
      top += last ? ((now - last) * 45) / 1000 : 0;
      last = now;
      el.scrollTop = top;
      if (top >= el.scrollHeight - el.clientHeight) return setScrolling(false);
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [scrolling]);

  const playMusic = () => audio.current?.play().catch(() => setPlaying(false));
  const begin = () => {
    setOpen(true);
    playMusic(); // browsers only allow sound after a tap
    setTimeout(() => setScrolling(true), 2000);
  };
  const stop = () => setScrolling(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="viewer" style={{ background: d.color, color: d.accent }}>
        {d.music && <audio ref={audio} src={d.music} loop onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />}
        {!open ? (
          <div className="opener">
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.2 }}>
              <h1>{d.details.bride} &amp; {d.details.groom}</h1>
              <p>invite you to their wedding</p>
              <button onClick={begin}>Open invitation</button>
            </motion.div>
          </div>
        ) : (
          <div className="viewer-scroll" ref={box} onWheel={stop} onTouchStart={stop}>
            <Sheet d={d} animated />
          </div>
        )}
        <Petals />
        {open && ["l", "r"].map((side) => (
          <motion.div key={side} className={"door " + side} style={{ background: d.accent, borderColor: d.color }}
            animate={{ x: side === "l" ? "-101%" : "101%" }} transition={{ duration: 1.5, delay: 0.15, ease: [0.7, 0, 0.3, 1] }} />
        ))}
        <div className="viewer-controls">
          {open && <button onClick={() => {
            const el = box.current;
            if (el.scrollTop + el.clientHeight >= el.scrollHeight - 2) el.scrollTop = 0;
            setScrolling(!scrolling);
          }}>{scrolling ? "Pause scroll" : "Auto scroll"}</button>}
          {open && d.music && <button onClick={() => (playing ? audio.current.pause() : playMusic())}>{playing ? "Mute music" : "Play music"}</button>}
          {onClose && <button onClick={onClose}>Close preview</button>}
        </div>
      </div>
    </MotionConfig>
  );
}

export default function Invitation() {
  const { id } = useParams();
  const [d, setD] = useState(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    fetch(`/api/invitations/${id}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setD)
      .catch(() => setError(true));
  }, [id]);
  if (error) return <p className="viewer-status">This invitation could not be loaded. Check the link and try again.</p>;
  return d ? <InvitationView d={d} /> : <p className="viewer-status">Loading invitation…</p>;
}
