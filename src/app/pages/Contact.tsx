import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Mail, Phone, MapPin, Send, Loader2, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import emailjs from '@emailjs/browser';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/config/site';
import { SeoHead } from '@/app/components/SeoHead';
import { trackEvent } from '@/lib/analytics';
import { getRouteSeo } from '@/data/seoMeta';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_95vlpkm';
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_0qa1oqq';
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'GVlBzWg1-Gt1lVbOq';

      const templateParams = {
        from_name: formData.name,
        reply_to: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
        name: formData.name,
        title: formData.subject,
        email: formData.email,
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      trackEvent('contact_form_submit', { button_location: 'contact_form' });
      toast.success("Message sent successfully! We'll get back to you soon.");
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      console.error('EmailJS Error:', error);
      toast.error('Failed to send message. Please reach us directly on WhatsApp or email.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const seo = getRouteSeo('/contact')!;

  return (
    <div className="min-h-screen bg-[#F4F6F9] text-slate-900 pt-24 pb-16">
      <SeoHead
        title={seo.title}
        description={seo.description}
        canonicalPath={seo.path}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">
            Get in Touch with SmartGodown
          </h1>
          <p className="text-slate-600">
            Book an on-site Pune shop demo, request a Machine-ID license key, or ask about CA / Hardware Dealer partnerships.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Card className="p-5 bg-white border border-slate-200">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Email</h3>
                  <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="text-sm text-slate-600 hover:text-blue-600 break-all">
                    {SITE_CONFIG.supportEmail}
                  </a>
                </div>
              </div>
            </Card>

            <Card className="p-5 bg-white border border-slate-200">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Phone &amp; WhatsApp</h3>
                  <a href={`tel:+${SITE_CONFIG.whatsappNumber}`} className="text-sm text-slate-600 hover:text-blue-600 block">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <a
                    href={buildWhatsAppUrl('Namaste! I want to schedule a SmartGodown demo.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { button_location: 'contact_card' })}
                    className="inline-flex items-center gap-1.5 mt-2 text-xs font-bold text-emerald-700 hover:underline"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> Chat directly on WhatsApp →
                  </a>
                </div>
              </div>
            </Card>

            <Card className="p-5 bg-white border border-slate-200">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{SITE_CONFIG.legalEntity}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{SITE_CONFIG.address}</p>
                  <p className="text-xs text-slate-500 mt-1">GST Status: {SITE_CONFIG.gstStatus}</p>
                </div>
              </div>
            </Card>

            <Card className="p-5 bg-blue-50 border border-blue-200">
              <h3 className="font-bold text-slate-900 text-sm mb-1">Field Demos &amp; Onboarding</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                On-site Pune wholesale shop demos available weekdays 2:00 PM – 4:30 PM. Remote AnyDesk / WhatsApp support across India within 24 hours.
              </p>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Card className="p-6 sm:p-8 bg-white border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-5">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-slate-600 mb-1">Name *</label>
                    <Input id="contact-name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} placeholder="Your full name" disabled={isSubmitting} required />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold text-slate-600 mb-1">Email *</label>
                    <Input id="contact-email" type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" disabled={isSubmitting} required />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-bold text-slate-600 mb-1">Phone / WhatsApp</label>
                    <Input id="contact-phone" type="tel" name="phone" autoComplete="tel" value={formData.phone} onChange={handleChange} placeholder={SITE_CONFIG.phoneDisplay} disabled={isSubmitting} />
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-bold text-slate-600 mb-1">Subject *</label>
                    <Input id="contact-subject" name="subject" autoComplete="off" value={formData.subject} onChange={handleChange} placeholder="Demo / License / CA Partnership" disabled={isSubmitting} required />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold text-slate-600 mb-1">Message *</label>
                  <Textarea id="contact-message" name="message" value={formData.message} onChange={handleChange} placeholder="Tell us your trade (Electrical / Hardware / Plumbing) and city..." rows={5} disabled={isSubmitting} required />
                </div>
                <Button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold gap-2 py-5">
                  {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</> : <><Send className="w-4 h-4" /> Send Message</>}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
