import { useState, type FormEvent } from 'react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import Section from './Section';

export default function Contact() {
  const [status, setStatus] = useState('');
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Opportunity from ${d.get('name')}`);
    const body = encodeURIComponent(`${d.get('message')}\n\nFrom: ${d.get('name')} (${d.get('email')})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus(`Your email app should open with the message ready to send. If it doesn't, write to ${profile.email}.`);
  };
  const row = 'flex items-center gap-3 break-all';
  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-10 lg:grid-cols-2">
        <ul className="space-y-4">
          <li><a className={`${row} hover:text-blue`} href={`mailto:${profile.email}`}><Mail />{profile.email}</a></li>
          <li><a className={`${row} hover:text-blue`} href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin />LinkedIn profile</a></li>
          {profile.github && <li><a className={`${row} hover:text-blue`} href={profile.github} target="_blank" rel="noopener noreferrer"><Github />GitHub profile</a></li>}
          <li className={row}><MapPin />{profile.location}</li>
        </ul>
        <form onSubmit={submit} className="space-y-4">
          <label className="block text-sm">Name<input className="field" name="name" required autoComplete="name" /></label>
          <label className="block text-sm">Your email<input className="field" name="email" type="email" required autoComplete="email" /></label>
          <label className="block text-sm">Message<textarea className="field" name="message" rows={5} required /></label>
          <button className="btn bg-blue text-ink hover:bg-violet" type="submit">Open email draft</button>
          <p role="status" className="text-sm text-mist">{status}</p>
        </form>
      </div>
    </Section>
  );
}
