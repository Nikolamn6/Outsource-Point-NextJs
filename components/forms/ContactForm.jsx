'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/components/ui/sonner';
import { CONTACT_INFO } from '@/data/siteData';
import { sendContactEmail } from '@/lib/emailjs';
import { trackFormSubmit } from '@/lib/gtm';
import ConsentCheckbox from '@/components/ConsentCheckbox';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [consent, setConsent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!consent) return;
    setIsSubmitting(true);
    try {
      await sendContactEmail(formData);
      trackFormSubmit('contact');
      setConsent(false);
      toast.success('Благодарим ви за съобщението!', {
        description: 'Ще се свържем с вас възможно най-скоро.',
      });
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error('Contact form error:', error);
      toast.error('Възникна грешка при изпращането.', {
        description: 'Моля, опитайте отново или ни пишете директно на ' + CONTACT_INFO.email,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 rounded-2xl p-8">
      <h2 className="text-xl font-bold text-[#2E4A91] mb-6">Пишете ни</h2>
      <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
        <div>
          <Label htmlFor="name" className="text-slate-700 font-medium">Име</Label>
          <Input
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="mt-2 bg-white"
            placeholder="Вашето име"
            required
            data-testid="contact-name-input"
          />
        </div>
        <div>
          <Label htmlFor="email" className="text-slate-700 font-medium">Имейл</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="mt-2 bg-white"
            placeholder="email@example.com"
            required
            data-testid="contact-email-input"
          />
        </div>
        <div>
          <Label htmlFor="phone" className="text-slate-700 font-medium">Телефон</Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="mt-2 bg-white"
            placeholder="+359 ..."
            data-testid="contact-phone-input"
          />
        </div>
        <div>
          <Label htmlFor="message" className="text-slate-700 font-medium">Съобщение</Label>
          <Textarea
            id="message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="mt-2 bg-white min-h-[150px]"
            placeholder="Вашето съобщение..."
            required
            data-testid="contact-message-input"
          />
        </div>
        <ConsentCheckbox id="contact-consent" checked={consent} onChange={setConsent} />
        <Button
          type="submit"
          className="btn-primary w-full text-lg py-6"
          data-testid="contact-submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 w-5 h-5 animate-spin" />
              Изпращане...
            </>
          ) : (
            <>
              <Send className="mr-2 w-5 h-5" />
              Изпратете съобщение
            </>
          )}
        </Button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-slate-500 mb-4">или</p>
        <Link href="/zapazi-chas/">
          <Button className="btn-secondary w-full" data-testid="contact-appointment-btn">
            Запазете час за консултация
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default ContactForm;
