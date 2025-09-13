'use client';

import { useTranslations } from 'next-intl';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Link from 'next/link';
import { useState } from 'react';

interface FooterLink {
  title: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

export default function Footer({ locale }: { locale: 'en' | 'ar' }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const t = useTranslations('footer');

  const validationSchema = Yup.object({
    email: Yup.string()
      .email(t('subscription.validation.email'))
      .required(t('subscription.validation.required')),
  });

  const formik = useFormik({
    initialValues: {
      email: '',
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      setIsSubmitting(true);
      setSubmitMessage('');

      try {
        // Mock API call - this would send to Strapi
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Check for duplicate email (mock check)
        const isDuplicate = Math.random() < 0.1; // 10% chance of duplicate

        if (isDuplicate) {
          setSubmitMessage(t('subscription.messages.duplicate'));
        } else {
          setSubmitMessage(t('subscription.messages.success'));
          resetForm();
        }
      } catch (error) {
        setSubmitMessage(t('subscription.messages.error'));
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  const footerSections: FooterSection[] = [
    {
      title: t('sections.services.title'),
      links: [
        { title: t('sections.services.web'), href: '/services/web-development' },
        { title: t('sections.services.mobile'), href: '/services/mobile-development' },
        { title: t('sections.services.marketing'), href: '/services/digital-marketing' },
        { title: t('sections.services.consulting'), href: '/services/consulting' },
      ],
    },
    {
      title: t('sections.company.title'),
      links: [
        { title: t('sections.company.about'), href: '/about' },
        { title: t('sections.company.team'), href: '/team' },
        { title: t('sections.company.careers'), href: '/careers' },
        { title: t('sections.company.contact'), href: '/contact' },
      ],
    },
    {
      title: t('sections.resources.title'),
      links: [
        { title: t('sections.resources.blog'), href: '/blog' },
        { title: t('sections.resources.case-studies'), href: '/case-studies' },
        { title: t('sections.resources.help'), href: '/help' },
        { title: t('sections.resources.privacy'), href: '/privacy' },
      ],
    },
  ];

  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-yellow-800 mb-4">
              {t('company.name')}
            </h3>
            <p className="text-gray-400 mb-6 max-w-md">{t('company.description')}</p>

            {/* Social Links */}
            <div className="flex space-x-4 mb-6">
              <a
                href="https://facebook.com"
                className="text-gray-400 hover:text-yellow-800 transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                className="text-gray-400 hover:text-yellow-800 transition-colors"
                aria-label="Twitter"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                className="text-gray-400 hover:text-yellow-800 transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                className="text-gray-400 hover:text-yellow-800 transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.621 5.367 11.988 11.988 11.988s11.987-5.367 11.987-11.988C24.014 5.367 18.648.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.321-1.295C3.595 14.24 2.29 12.527 2.29 10.456c0-2.071 1.305-3.784 2.838-5.237.873-.805 2.024-1.295 3.321-1.295 1.297 0 2.448.49 3.321 1.295 1.533 1.453 2.838 3.166 2.838 5.237 0 2.071-1.305 3.784-2.838 5.237-.873.805-2.024 1.295-3.321 1.295z" />
                </svg>
              </a>
            </div>

            {/* Contact Info */}
            <div className="text-gray-400 space-y-2">
              <p>{t('company.address')}</p>
              <p>{t('company.phone')}</p>
              <p>{t('company.email')}</p>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-lg font-semibold text-yellow-800 mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Subscription */}
        <div className="bg-gray-900 rounded-lg p-8 mb-8">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-yellow-800 mb-4">
              {t('subscription.title')}
            </h3>
            <p className="text-gray-400 mb-6">{t('subscription.description')}</p>

            <form
              onSubmit={formik.handleSubmit}
              className="flex flex-col sm:flex-row gap-4"
            >
              <div className="flex-1">
                <input
                  type="email"
                  placeholder={t('subscription.placeholder')}
                  className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white focus:border-yellow-800 focus:outline-none"
                  {...formik.getFieldProps('email')}
                />
                {formik.touched.email && formik.errors.email && (
                  <p className="text-red-500 text-sm mt-1 text-left">
                    {formik.errors.email}
                  </p>
                )}
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-yellow-800 hover:bg-yellow-900 text-white px-8 py-3 rounded-lg transition-colors font-semibold disabled:opacity-50"
              >
                {isSubmitting ? t('subscription.submitting') : t('subscription.submit')}
              </button>
            </form>

            {submitMessage && (
              <p
                className={`mt-4 text-sm ${
                  submitMessage.includes('success') || submitMessage.includes('نجح')
                    ? 'text-green-500'
                    : 'text-red-500'
                }`}
              >
                {submitMessage}
              </p>
            )}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} {t('company.name')}. {t('copyright')}
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link
                href="/privacy"
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                {t('legal.privacy')}
              </Link>
              <Link
                href="/terms"
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                {t('legal.terms')}
              </Link>
              <Link
                href="/cookies"
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                {t('legal.cookies')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
