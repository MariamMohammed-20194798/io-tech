'use client';

import { useTranslations } from 'next-intl';
import { useState, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

interface FooterProps {
  locale: 'en' | 'ar';
}

interface SubscriptionFormValues {
  email: string;
}

interface SubscriptionState {
  status: 'idle' | 'loading' | 'success' | 'error' | 'duplicate';
  message: string;
}

export default function Footer({ locale }: FooterProps) {
  const t = useTranslations('footer');
  const [subscriptionState, setSubscriptionState] = useState<SubscriptionState>({
    status: 'idle',
    message: '',
  });
  const [subscribedEmails, setSubscribedEmails] = useState<string[]>([]);

  // Load subscribed emails from localStorage on component mount
  useEffect(() => {
    const stored = localStorage.getItem('subscribedEmails');
    if (stored) {
      setSubscribedEmails(JSON.parse(stored));
    }
  }, []);

  // Validation schema
  const validationSchema = Yup.object({
    email: Yup.string()
      .email(t('subscription.invalid'))
      .required(t('subscription.invalid')),
  });

  const handleSubmit = async (
    values: SubscriptionFormValues,
    {
      setSubmitting,
      resetForm,
    }: { setSubmitting: (isSubmitting: boolean) => void; resetForm: () => void }
  ) => {
    setSubscriptionState({ status: 'loading', message: '' });

    // Check for duplicate email
    if (subscribedEmails.includes(values.email.toLowerCase())) {
      setSubscriptionState({
        status: 'duplicate',
        message: t('subscription.duplicate'),
      });
      setSubmitting(false);
      return;
    }

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Add email to subscribed list
      const newSubscribedEmails = [...subscribedEmails, values.email.toLowerCase()];
      setSubscribedEmails(newSubscribedEmails);
      localStorage.setItem('subscribedEmails', JSON.stringify(newSubscribedEmails));

      setSubscriptionState({
        status: 'success',
        message: t('subscription.success'),
      });
      resetForm();

      // Clear success message after 3 seconds
      setTimeout(() => {
        setSubscriptionState({ status: 'idle', message: '' });
      }, 3000);
    } catch {
      setSubscriptionState({
        status: 'error',
        message: t('subscription.error'),
      });
    }

    setSubmitting(false);
  };

  const socialIcons = [
    {
      name: 'Facebook',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      name: 'Twitter',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297zm7.83-9.281c-.49 0-.98-.49-.98-.98s.49-.98.98-.98.98.49.98.98-.49.98-.98.98zm-7.83 1.297c-2.026 0-3.323 1.297-3.323 3.323s1.297 3.323 3.323 3.323 3.323-1.297 3.323-3.323-1.297-3.323-3.323-3.323z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
  ];

  const quickLinks = [
    { key: 'about', href: '/about' },
    { key: 'services', href: '/services' },
    { key: 'team', href: '/team' },
    { key: 'contact', href: '/contact' },
    { key: 'blog', href: '/blog' },
    { key: 'careers', href: '/careers' },
  ];

  const legalLinks = [
    { key: 'privacy', href: '/privacy' },
    { key: 'terms', href: '/terms' },
    { key: 'cookies', href: '/cookies' },
    { key: 'disclaimer', href: '/disclaimer' },
  ];

  const isRTL = locale === 'ar';

  return (
    <footer
      className={`bg-brown-dark text-white mt-10 ${isRTL ? 'rtl' : 'ltr'}`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Main content section */}
      <div className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Newsletter Subscription */}
            <div className="lg:col-span-2">
              <h3 className="text-xl font-semibold mb-4">{t('subscription.title')}</h3>
              <p className="text-gray-300 mb-6">{t('subscription.description')}</p>

              <Formik
                initialValues={{ email: '' }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting }) => (
                  <Form className="space-y-4">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Field
                        name="email"
                        type="email"
                        placeholder={t('subscription.email')}
                        className="flex-1 px-4 py-3 bg-white text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-white/50 placeholder-gray-500"
                        dir="ltr"
                      />
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-6 py-3 bg-[#8B4513] text-white rounded-md hover:bg-[#A0522D] transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                      >
                        {isSubmitting ? (
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            {isRTL ? 'جاري الإرسال...' : 'Subscribing...'}
                          </div>
                        ) : (
                          t('subscription.submit')
                        )}
                      </button>
                    </div>

                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-red-300 text-sm"
                    />

                    {/* Status messages */}
                    {subscriptionState.message && (
                      <div
                        className={`text-sm p-3 rounded-md ${
                          subscriptionState.status === 'success'
                            ? 'bg-green-600 text-white'
                            : subscriptionState.status === 'error' ||
                              subscriptionState.status === 'duplicate'
                            ? 'bg-red-600 text-white'
                            : 'bg-blue-600 text-white'
                        }`}
                      >
                        {subscriptionState.message}
                      </div>
                    )}
                  </Form>
                )}
              </Formik>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-semibold mb-4">{t('quickLinks.title')}</h3>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.key}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors block py-1"
                    >
                      {t(`quickLinks.${link.key}`)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-xl font-semibold mb-4">{t('contact.title')}</h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm">{t('contact.address')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <span className="text-sm">{t('contact.phone')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <span className="text-sm">{t('contact.email')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm">{t('contact.hours')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Divider line */}
      <div className="border-t border-white/20"></div>

      {/* Bottom section */}
      <div className="py-6 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            {/* Legal Links */}
            <div className="flex flex-wrap items-center gap-6">
              {legalLinks.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  className="text-gray-300 hover:text-white transition-colors text-sm"
                >
                  {t(`legal.${link.key}`)}
                </a>
              ))}
            </div>

            {/* Social Media */}
            <div className="flex items-center gap-4">
              <span className="text-gray-300 text-sm mr-2">{t('social.title')}</span>
              {socialIcons.map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors"
                  aria-label={t(`social.${social.name.toLowerCase()}`)}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-gray-300 text-sm text-center sm:text-left">
                {t('copyright')}
              </div>
              <div className="text-gray-400 text-sm">{t('poweredBy')}</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
