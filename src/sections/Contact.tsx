import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Github, Linkedin } from '../components/common/Icons';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { profile } from '../data/profile';
import { clsx } from 'clsx';

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 20) {
      newErrors.message = 'Message must be at least 20 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setStatus('submitting');
    setStatusMessage('');

    try {
      // TODO: Replace with actual form endpoint (Formspree, Netlify Forms, EmailJS, etc.)
      // const response = await fetch('https://formspree.io/f/your-form-id', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData),
      // });
      // if (!response.ok) throw new Error('Submission failed');

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setStatus('success');
      setStatusMessage('Thanks for reaching out! I\'ll get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
      setStatusMessage('Something went wrong. Please try again or email me directly.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const socialLinks = [
    { label: 'GitHub', href: profile.social.github, icon: Github },
    { label: 'LinkedIn', href: profile.social.linkedin, icon: Linkedin },
    { label: 'Email', href: `mailto:${profile.social.email}`, icon: Mail },
  ];

  return (
    <section
      id="contact"
      className="section border-y border-[var(--color-border)]"
      aria-labelledby="contact-heading"
    >
      <div className="container mx-auto px-[var(--space-container-x)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Side - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <SectionHeading
              number="11"
              title="Have Something in Mind?"
              subtitle="Let's create something meaningful. I'm always interested in interesting engineering problems, opportunities and collaborations."
            />

            <div className="mt-12 space-y-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.label !== 'Email' ? '_blank' : undefined}
                  rel={social.label !== 'Email' ? 'noopener noreferrer' : undefined}
                  className={clsx(
                    'flex items-center gap-4 p-4 rounded-[var(--radius-card)]',
                    'bg-[var(--color-surface)] border border-[var(--color-border)]',
                    'transition-all duration-[var(--transition-standard)]',
                    'hover:border-[var(--color-accent-muted)] hover:shadow-[var(--shadow-card)] hover:-translate-x-1',
                    'focus-visible:outline-[2px] focus-visible:outline-[var(--color-accent-lime)] focus-visible:outline-offset-2',
                  )}
                >
                  <div
                    className="w-10 h-10 rounded-[var(--radius-button)] flex items-center justify-center bg-[var(--color-accent-lime)]/10 flex-shrink-0"
                    aria-hidden="true"
                  >
                    <social.icon className="w-5 h-5 text-[var(--color-accent-lime)]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-metadata text-[var(--color-text-secondary)]">
                      {social.label}
                    </p>
                    <p className="text-body font-medium text-[var(--color-text-primary)] truncate max-w-xs">
                      {social.label === 'Email' ? profile.social.email : social.href.replace(/^https?:\/\//, '')}
                    </p>
                  </div>
                </a>
              ))}

              <div className="pt-4 border-t border-[var(--color-border)]">
                <p className="text-body text-[var(--color-text-secondary)]">
                  Prefer a direct conversation? Feel free to{' '}
                  <a
                    href={`mailto:${profile.social.email}`}
                    className="text-[var(--color-accent-lime)] hover:underline font-medium"
                  >
                    send me an email
                  </a>
                  {' '}instead.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <form
              onSubmit={handleSubmit}
              className={clsx(
                'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card-lg)] p-6 lg:p-8',
                'transition-all duration-[var(--transition-standard)]',
              )}
              noValidate
            >
              <div className="space-y-5">
                {/* Name Field */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-metadata text-[var(--color-text-secondary)] mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={clsx(
                      'w-full px-4 py-3 rounded-[var(--radius-button)]',
                      'bg-[var(--color-background)] border',
                      'text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)]',
                      'focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-lime)]',
                      'transition-all duration-[var(--transition-standard)]',
                      errors.name
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]',
                    )}
                    placeholder="Your name"
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    disabled={status === 'submitting'}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1.5 text-sm text-red-500 flex items-center gap-1" role="alert">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-metadata text-[var(--color-text-secondary)] mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={clsx(
                      'w-full px-4 py-3 rounded-[var(--radius-button)]',
                      'bg-[var(--color-background)] border',
                      'text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)]',
                      'focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-lime)]',
                      'transition-all duration-[var(--transition-standard)]',
                      errors.email
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]',
                    )}
                    placeholder="your@email.com"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    disabled={status === 'submitting'}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-sm text-red-500 flex items-center gap-1" role="alert">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Message Field */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-metadata text-[var(--color-text-secondary)] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={clsx(
                      'w-full px-4 py-3 rounded-[var(--radius-button)]',
                      'bg-[var(--color-background)] border',
                      'text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)]',
                      'focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-lime)]',
                      'transition-all duration-[var(--transition-standard)] resize-none',
                      'font-body',
                      errors.message
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]',
                    )}
                    placeholder="Tell me about your project, opportunity, or just say hi..."
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    disabled={status === 'submitting'}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1.5 text-sm text-red-500 flex items-center gap-1" role="alert">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Honeypot for spam protection */}
                <input type="checkbox" name="website" id="website" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  icon="arrow"
                  loading={status === 'submitting'}
                  disabled={status === 'submitting'}
                  className="mt-2"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    'Get in touch'
                  )}
                </Button>

                {/* Status Message */}
                <AnimatePresence mode="wait">
                  {(status === 'success' || status === 'error') && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className={clsx(
                        'mt-4 p-4 rounded-[var(--radius-button)] flex items-center gap-3',
                        status === 'success'
                          ? 'bg-green-500/10 border border-green-500/30 text-green-400'
                          : 'bg-red-500/10 border border-red-500/30 text-red-400',
                      )}
                      role="alert"
                    >
                      {status === 'success' ? (
                        <CheckCircle className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                      ) : (
                        <AlertCircle className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                      )}
                      <p className="text-body">{statusMessage}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}