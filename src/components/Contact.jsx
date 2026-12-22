import { useContext, useState } from 'react';
import emailjs from '@emailjs/browser';
import { LanguageContext } from '../locale';

const translations = {
  fr: { eyebrow: '06 / CONTACT', title: 'Construisons quelque chose', accent: 'ensemble.', intro: 'Un produit à livrer ou une équipe qui cherche un développeur full stack ? Contactez-moi.', call: 'Appeler', name: 'Votre nom', email: 'Votre adresse e-mail', message: 'Votre projet', placeholder: 'Parlez-moi de votre idée…', send: 'Envoyer le message ↗', sending: 'Envoi en cours…', success: 'Merci pour votre message. Je vous répondrai dès que possible.', error: 'L’envoi a échoué. Contactez-moi directement à yousseftitazaim@gmail.com.' },
  en: { eyebrow: '06 / CONTACT', title: 'Let’s build something', accent: 'together.', intro: 'Have a product to deliver or a team looking for a full-stack developer? Get in touch.', call: 'Call', name: 'Your name', email: 'Your email address', message: 'Your project', placeholder: 'Tell me a little about your idea…', send: 'Send message ↗', sending: 'Sending…', success: 'Thank you for your message. I’ll get back to you as soon as possible.', error: 'Your message could not be sent. Please email me directly at yousseftitazaim@gmail.com.' },
};

export default function Contact() {
  const language = useContext(LanguageContext);
  const t = translations[language];
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setStatus('');
    try {
      await emailjs.send('service_bl9o2eg', 'template_eiwzx14', {
        from_name: data.get('name'),
        from_email: data.get('email'),
        message: data.get('message'),
        to_name: 'Youssef',
        to_email: 'yousseftitazaim@gmail.com',
      }, 'KFUg11Ws6BWDrDPNZ');
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      setSending(false);
    }
  }

  return <section id="contact" className="contact-section">
    <div className="contact-intro"><p className="eyebrow">{t.eyebrow}</p><h2>{t.title}<br /><em>{t.accent}</em></h2><p>{t.intro}</p><a href="mailto:yousseftitazaim@gmail.com">yousseftitazaim@gmail.com ↗</a><div className="contact-socials"><a href="https://linkedin.com/in/youssef-titazaim" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/Zaim211" target="_blank" rel="noreferrer">GitHub ↗</a></div><a href="tel:+212673967062">{t.call} +212 673 967 062</a></div>
    <div className="contact-form-panel"><form onSubmit={handleSubmit} aria-busy={sending}>
      <label htmlFor="contact-name">{t.name}<input id="contact-name" name="name" autoComplete="name" required maxLength={100} placeholder={t.name} /></label>
      <label htmlFor="contact-email">{t.email}<input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="vous@exemple.com" /></label>
      <label htmlFor="contact-message">{t.message}<textarea id="contact-message" name="message" required minLength={10} maxLength={5000} rows={5} placeholder={t.placeholder} /></label>
      <button disabled={sending} type="submit">{sending ? t.sending : t.send}</button>
      <p className="form-status" role="status">{status && t[status]}</p>
    </form></div>
  </section>;
}
