'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { ChevronDownIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface HeaderProps {
  locale: 'en' | 'ar';
}

export default function Header({ locale }: HeaderProps) {
  const t = useTranslations('header');
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleLanguage = () => setIsLanguageOpen(!isLanguageOpen);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const isRTL = locale === 'ar';

  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-brown-dark backdrop-blur-sm border-b border-brown-light/20">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          className={`flex items-center justify-between h-16 md:h-20 ${
            isRTL ? 'rtl' : ''
          }`}
        >
          {/* Logo */}
          <div className="ml-3 flex-shrink-0">
            <Image src="/logo.png" alt={t('logo')} width={100} height={100} />
          </div>

          {/* Navigation Menu - Desktop */}
          <div
            className={`hidden lg:flex items-center ${
              isRTL
                ? 'space-x-reverse space-x-8 xl:space-x-12'
                : 'space-x-8 xl:space-x-12'
            }`}
          >
            <Link
              href={`/${locale}/about`}
              className="text-white hover:text-amber-400 transition-colors duration-200 text-sm xl:text-base font-medium"
            >
              {t('nav.about')}
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                className={`flex items-center text-white hover:text-amber-400 transition-colors duration-200 text-sm xl:text-base font-medium ${
                  isRTL ? 'space-x-reverse space-x-1' : 'space-x-1'
                }`}
              >
                <span>{t('nav.services')}</span>
                <ChevronDownIcon
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isServicesOpen ? 'rotate-180' : ''
                  } ${isRTL ? 'rtl-flip' : ''}`}
                />
              </button>

              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className={`absolute top-full mt-2 w-[800px] bg-brown-dark/95 backdrop-blur-lg rounded-xl shadow-2xl border border-brown-light/20 ${
                      isRTL ? 'right-0' : 'left-0'
                    } overflow-hidden`}
                  >
                    <div className="p-6">
                      <div className="grid grid-cols-4 gap-6">
                        {/* Legal Services */}
                        <div>
                          <h3 className="text-amber-400 font-semibold text-sm mb-3">
                            {t('services.categories.legal')}
                          </h3>
                          <div className="space-y-2">
                            <Link
                              href={`/${locale}/services/legal/consultation`}
                              className="block text-white hover:text-amber-300 text-sm py-1 transition-colors duration-200"
                            >
                              {t('services.legal.consultation')}
                            </Link>
                            <Link
                              href={`/${locale}/services/legal/foreign-investment`}
                              className="block text-white hover:text-amber-300 text-sm py-1 transition-colors duration-200"
                            >
                              {t('services.legal.foreign-investment')}
                            </Link>
                            <Link
                              href={`/${locale}/services/legal/contracts`}
                              className="block text-white hover:text-amber-300 text-sm py-1 transition-colors duration-200"
                            >
                              {t('services.legal.contracts')}
                            </Link>
                            <Link
                              href={`/${locale}/services/legal/notarization`}
                              className="block text-white hover:text-amber-300 text-sm py-1 transition-colors duration-200"
                            >
                              {t('services.legal.notarization')}
                            </Link>
                            <Link
                              href={`/${locale}/services/legal/insurance`}
                              className="block text-white hover:text-amber-300 text-sm py-1 transition-colors duration-200"
                            >
                              {t('services.legal.insurance')}
                            </Link>
                          </div>
                        </div>

                        {/* Business Services */}
                        <div>
                          <h3 className="text-amber-400 font-semibold text-sm mb-3">
                            {t('services.categories.business')}
                          </h3>
                          <div className="space-y-2">
                            <Link
                              href={`/${locale}/services/business/defense`}
                              className="block text-white hover:text-amber-300 text-sm py-1 transition-colors duration-200"
                            >
                              {t('services.legal.defense')}
                            </Link>
                            <Link
                              href={`/${locale}/services/business/banks`}
                              className="block text-white hover:text-amber-300 text-sm py-1 transition-colors duration-200"
                            >
                              {t('services.business.banks')}
                            </Link>
                            <Link
                              href={`/${locale}/services/business/corporate-governance`}
                              className="block text-white hover:text-amber-300 text-sm py-1 transition-colors duration-200"
                            >
                              {t('services.business.corporate-governance')}
                            </Link>
                            <Link
                              href={`/${locale}/services/business/liquidation`}
                              className="block text-white hover:text-amber-300 text-sm py-1 transition-colors duration-200"
                            >
                              {t('services.business.liquidation')}
                            </Link>
                            <Link
                              href={`/${locale}/services/business/regulations`}
                              className="block text-white hover:text-amber-300 text-sm py-1 transition-colors duration-200"
                            >
                              {t('services.business.regulations')}
                            </Link>
                          </div>
                        </div>

                        {/* Corporate Services */}
                        <div>
                          <h3 className="text-amber-400 font-semibold text-sm mb-3">
                            {t('services.categories.corporate')}
                          </h3>
                          <div className="space-y-2">
                            <Link
                              href={`/${locale}/services/corporate/companies-institutions`}
                              className="block text-white hover:text-amber-300 text-sm py-1 transition-colors duration-200"
                            >
                              {t('services.corporate.companies-institutions')}
                            </Link>
                            <Link
                              href={`/${locale}/services/corporate/arbitration`}
                              className="block text-white hover:text-amber-300 text-sm py-1 transition-colors duration-200"
                            >
                              {t('services.corporate.arbitration')}
                            </Link>
                            <Link
                              href={`/${locale}/services/corporate/intellectual-property`}
                              className="block text-white hover:text-amber-300 text-sm py-1 transition-colors duration-200"
                            >
                              {t('services.corporate.intellectual-property')}
                            </Link>
                            <Link
                              href={`/${locale}/services/corporate/restructuring`}
                              className="block text-white hover:text-amber-300 text-sm py-1 transition-colors duration-200"
                            >
                              {t('services.corporate.restructuring')}
                            </Link>
                          </div>
                        </div>

                        {/* Specialized Services */}
                        <div>
                          <h3 className="text-amber-400 font-semibold text-sm mb-3">
                            {t('services.categories.specialized')}
                          </h3>
                          <div className="space-y-2">
                            <Link
                              href={`/${locale}/services/specialized/establishing`}
                              className="block text-white hover:text-amber-300 text-sm py-1 transition-colors duration-200"
                            >
                              {t('services.specialized.establishing')}
                            </Link>
                            <Link
                              href={`/${locale}/services/specialized/agencies`}
                              className="block text-white hover:text-amber-300 text-sm py-1 transition-colors duration-200"
                            >
                              {t('services.specialized.agencies')}
                            </Link>
                            <Link
                              href={`/${locale}/services/specialized/vision-2030`}
                              className="block text-white hover:text-amber-300 text-sm py-1 transition-colors duration-200"
                            >
                              {t('services.specialized.vision-2030')}
                            </Link>
                            <Link
                              href={`/${locale}/services/specialized/estates`}
                              className="block text-white hover:text-amber-300 text-sm py-1 transition-colors duration-200"
                            >
                              {t('services.specialized.estates')}
                            </Link>
                          </div>
                        </div>
                      </div>

                      {/* Read more button */}
                      <div className="mt-6 pt-4 border-t border-brown-light/20">
                        <Link
                          href={`/${locale}/services`}
                          className="inline-flex items-center text-amber-400 hover:text-amber-300 text-sm font-medium transition-colors duration-200"
                        >
                          Read more
                          <ChevronDownIcon className="w-4 h-4 ml-1 rotate-[-90deg]" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href={`/${locale}/team`}
              className="text-white hover:text-amber-400 transition-colors duration-200 text-sm xl:text-base font-medium"
            >
              {t('nav.team')}
            </Link>

            <Link
              href={`/${locale}/blogs`}
              className="text-white hover:text-amber-400 transition-colors duration-200 text-sm xl:text-base font-medium"
            >
              {t('nav.blogs')}
            </Link>

            <Link
              href={`/${locale}/contact`}
              className="text-white hover:text-amber-400 transition-colors duration-200 text-sm xl:text-base font-medium"
            >
              {t('nav.contact')}
            </Link>
          </div>

          {/* Right Side Actions */}
          <div
            className={`flex items-center ${
              isRTL ? 'space-x-reverse space-x-4' : 'space-x-4'
            }`}
          >
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={toggleLanguage}
                className={`flex items-center text-white hover:text-amber-400 transition-colors duration-200 text-sm font-medium ${
                  isRTL ? 'space-x-reverse space-x-1' : 'space-x-1'
                }`}
              >
                <span>{t('language.' + locale)}</span>
                <ChevronDownIcon
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isLanguageOpen ? 'rotate-180' : ''
                  } ${isRTL ? 'rtl-flip' : ''}`}
                />
              </button>

              {isLanguageOpen && (
                <div className="absolute top-full right-0 mt-2 w-32 bg-white rounded-lg shadow-lg py-2 border">
                  <Link
                    href="/en"
                    className="block px-4 py-2 text-gray-800 hover:bg-amber-50 hover:text-amber-700 transition-colors duration-200"
                  >
                    English
                  </Link>
                  <Link
                    href="/ar"
                    className="block px-4 py-2 text-gray-800 hover:bg-amber-50 hover:text-amber-700 transition-colors duration-200"
                  >
                    العربية
                  </Link>
                </div>
              )}
            </div>

            {/* CTA Button */}
            <Link
              href={`/${locale}/contact?book=true`}
              className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 md:px-6 md:py-2.5 rounded-lg font-medium text-sm md:text-base transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              {t('cta.book')}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={toggleMobileMenu}
              className="text-white p-2 hover:text-amber-400 transition-colors duration-200"
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="w-6 h-6" />
              ) : (
                <Bars3Icon className="w-6 h-6" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="lg:hidden bg-brown-dark/95 backdrop-blur-sm border-t border-brown-light/20"
          >
            <div className="px-4 py-6 space-y-4">
              <Link
                href={`/${locale}/about`}
                className="block text-white hover:text-amber-400 py-2 text-base font-medium transition-colors duration-200"
                onClick={toggleMobileMenu}
              >
                {t('nav.about')}
              </Link>

              {/* Services Mobile - Direct Link */}
              <Link
                href={`/${locale}/services`}
                className="block text-white hover:text-amber-400 py-2 text-base font-medium transition-colors duration-200"
                onClick={toggleMobileMenu}
              >
                {t('nav.services')}
              </Link>

              <Link
                href={`/${locale}/team`}
                className="block text-white hover:text-amber-400 py-2 text-base font-medium transition-colors duration-200"
                onClick={toggleMobileMenu}
              >
                {t('nav.team')}
              </Link>

              <Link
                href={`/${locale}/blogs`}
                className="block text-white hover:text-amber-400 py-2 text-base font-medium transition-colors duration-200"
                onClick={toggleMobileMenu}
              >
                {t('nav.blogs')}
              </Link>

              <Link
                href={`/${locale}/contact`}
                className="block text-white hover:text-amber-400 py-2 text-base font-medium transition-colors duration-200"
                onClick={toggleMobileMenu}
              >
                {t('nav.contact')}
              </Link>

              {/* Mobile Language Selector */}
              <div className="border-t border-white/10 pt-4">
                <button
                  onClick={toggleLanguage}
                  className="flex items-center justify-between w-full text-white hover:text-amber-400 py-2 text-base font-medium transition-colors duration-200"
                >
                  <span>{t('language.current')}</span>
                  <ChevronDownIcon
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isLanguageOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isLanguageOpen && (
                  <div className="mt-2 ml-4 space-y-2">
                    <Link
                      href="/en"
                      className="block text-gray-300 hover:text-amber-400 py-2 text-sm transition-colors duration-200"
                      onClick={toggleMobileMenu}
                    >
                      English
                    </Link>
                    <Link
                      href="/ar"
                      className="block text-gray-300 hover:text-amber-400 py-2 text-sm transition-colors duration-200"
                      onClick={toggleMobileMenu}
                    >
                      العربية
                    </Link>
                  </div>
                )}
              </div>

              {/* Mobile CTA */}
              <div className="pt-4">
                <Link
                  href={`/${locale}/contact?book=true`}
                  className="bg-brown-dark/90 border border-white block w-full text-white px-6 py-3 rounded-lg font-medium text-center duration-200 shadow-md hover:shadow-lg"
                  onClick={toggleMobileMenu}
                >
                  {t('cta.book')}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Click outside to close dropdowns */}
      {(isLanguageOpen || isMobileMenuOpen) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setIsLanguageOpen(false);
            setIsMobileMenuOpen(false);
          }}
        />
      )}
    </header>
  );
}
