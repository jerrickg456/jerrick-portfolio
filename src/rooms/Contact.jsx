import { useState } from 'react';
import Beams from '../rb/Beams';
import { HugeiconsIcon } from '@hugeicons/react';
import { SentIcon } from '@hugeicons/core-free-icons';
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import { profile } from '../data';

const links = [
  { icon: SiGmail, color: '#EA4335', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: FaLinkedinIn, color: '#0A66C2', label: 'LinkedIn', value: 'Jerrick Austin Manuel G', href: profile.linkedin },
  { icon: FaGithub, color: '#ffffff', label: 'GitHub', value: `github.com/${profile.handle}`, href: profile.github },
  { icon: FaWhatsapp, color: '#25D366', label: 'WhatsApp', value: profile.phone, href: profile.whatsapp },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const body = `${form.message}\n\n— ${form.name} (${form.email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio — hello from ${form.name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section className="room room--contact scrolly">
      <div className="room__bg room__bg--fixed">
        <Beams color="#60a5fa" beamWidth={110} rotation={28} speed={0.6} brightness={1.1} grain={0.25} />
      </div>
      <div className="room__shade" />

      <div className="room__inner contact2">
        <div className="contact2__head">
          <span className="kicker">Contact</span>
          <h2 className="serif contact2__title">
            Let’s build something <em>unforgettable.</em>
          </h2>
          <p>Got an idea, an internship, or a hackathon team that needs one more builder? My inbox is open.</p>
        </div>

        <div className="contact2__grid">
          <div className="contact2__links">
            {links.map((l) => (
              <a key={l.label} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="glass-link">
                <span className="glass-link__icon" style={{ color: l.color, background: `${l.color}1f` }}>
                  <l.icon />
                </span>
                <span>
                  <small>{l.label}</small>
                  <b>{l.value}</b>
                </span>
                <span className="glass-link__arrow">↗</span>
              </a>
            ))}
          </div>

          <form className="glass-form" onSubmit={submit}>
            <label>
              Name
              <input name="name" value={form.name} onChange={set} placeholder="Your name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={set} placeholder="you@example.com" required />
            </label>
            <label>
              Message
              <textarea name="message" rows={4} value={form.message} onChange={set} placeholder="Tell me about your idea…" required />
            </label>
            <button className="pill-btn pill-btn--solid" type="submit">
              {sent ? 'Opening your mail app…' : 'Send message'} <HugeiconsIcon icon={SentIcon} size={18} />
            </button>
          </form>
        </div>
        <footer className="contact2__foot">
          © {new Date().getFullYear()} {profile.name} · Built with React &amp; React Bits
        </footer>
      </div>
    </section>
  );
}
