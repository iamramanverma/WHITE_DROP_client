import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, LoaderCircle, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { api } from '../lib/api.js';
import { whatsappUrl } from '../data.js';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'assistant', text: 'Hello! I’m here to help you plan the little details. Ask me about bottle sizes, custom labels, or delivery.' }]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const launchRef = useRef(null);
  const inputRef = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    inputRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeChat();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);
  function closeChat() {
    setOpen(false);
    window.requestAnimationFrame(() => launchRef.current?.focus());
  }

  async function sendMessage(event) {
    event.preventDefault();
    const question = text.trim();
    if (!question || busy) return;
    setText(''); setError('');
    const next = [...messages, { role: 'user', text: question }];
    setMessages(next); setBusy(true);
    try {
      const { answer } = await api('/ai/chat', { method: 'POST', body: { message: question, history: messages.slice(1).slice(-8).map(({ role, text: content }) => ({ role, content })) } });
      setMessages((items) => [...items, { role: 'assistant', text: answer }]);
    } catch (err) {
      setError(err.message || 'I couldn’t connect just now. Try WhatsApp and our team will be happy to help.');
    } finally { setBusy(false); }
  }

  return <>
    <button ref={launchRef} className={`chat-launch ${open ? 'chat-launch-open' : ''}`} type="button" aria-label={open ? 'Close chat assistant' : 'Open chat assistant'} aria-expanded={open} aria-controls="white-drop-chat" onClick={() => open ? closeChat() : setOpen(true)}>{open ? <X size={21} /> : <><MessageCircle size={20} /><span>Ask White Drop</span><span className="chat-sparkle"><Sparkles size={13} /></span></>}</button>
    {open && <section id="white-drop-chat" className="chat-panel" aria-label="WHITE DROP chat assistant">
      <div className="chat-head"><div className="chat-avatar"><Sparkles size={16} /></div><div><strong>A little help?</strong><small>WHITE DROP assistant · AI</small></div><button className="icon-btn" type="button" onClick={closeChat} aria-label="Close chat"><X size={18} /></button></div>
      <div className="chat-messages" aria-live="polite">
        {messages.map((message, index) => <div key={index} className={`chat-message ${message.role === 'user' ? 'chat-user' : ''}`}>{message.text}</div>)}
        {busy && <div className="chat-message"><LoaderCircle size={16} className="spin" /> Finding the right words…</div>}
        {error && <div className="chat-error">{error}<a href={whatsappUrl('Hi WHITE DROP, I have a question.')} target="_blank" rel="noreferrer">Continue on WhatsApp <ArrowUpRight size={13} /></a></div>}
      </div>
      <form className="chat-form" onSubmit={sendMessage}><label className="sr-only" htmlFor="chat-input">Your message</label><input ref={inputRef} id="chat-input" value={text} onChange={(event) => setText(event.target.value)} placeholder="Ask us anything…" maxLength={500} /><button type="submit" disabled={!text.trim() || busy} aria-label="Send message"><Send size={17} /></button></form>
      <div className="chat-foot"><span>AI may process your message to reply. Please don’t share private details. Prices are confirmed in your quote.</span><a href={whatsappUrl('Hi WHITE DROP, I’d like help confirming my event details.')} target="_blank" rel="noreferrer">Confirm with our team on WhatsApp <ArrowUpRight size={12} /></a></div>
    </section>}
  </>;
}
