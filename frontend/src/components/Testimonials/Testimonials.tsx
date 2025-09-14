'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { mediaUrl } from '@/lib/media';

interface Client {
  id: number;
  documentId: string;
  name: string;
  avatar?: {
    id: number;
    documentId: string;
    name: string;
    url: string;
    width: number;
    height: number;
    formats?: {
      thumbnail?: { url: string };
      small?: { url: string };
      medium?: { url: string };
      large?: { url: string };
    };
  }[];
  testimonial?: {
    type: string;
    children: {
      type: string;
      text: string;
    }[];
  }[];
  role?: string;
  company?: string;
}

interface TestimonialsProps {
  locale?: 'en' | 'ar';
  clients?: Client[];
}

// Utility function to extract text from Strapi blocks
function extractTextFromBlocks(blocks: Client['testimonial']): string {
  if (!blocks || !Array.isArray(blocks)) return '';

  return blocks
    .map((block) => {
      if (block.children && Array.isArray(block.children)) {
        return block.children
          .map((child) => child.text || '')
          .join('')
          .trim();
      }
      return '';
    })
    .join(' ')
    .trim();
}

export default function Testimonials({ locale, clients = [] }: TestimonialsProps) {
  const t = useTranslations('clients.testimonials');
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Filter clients that have testimonials
  const clientsWithTestimonials = clients.filter(
    (client) => client.testimonial && client.testimonial.length > 0
  );

  // Create testimonials array from client data, fallback to static data
  const testimonials =
    clientsWithTestimonials.length > 0
      ? clientsWithTestimonials.map((client) => ({
          text: extractTextFromBlocks(client.testimonial),
          author: client.name,
          role: client.role || '',
          company: client.company || '',
          position:
            client.role && client.company
              ? `${client.role}, ${client.company}`
              : client.role || client.company || '',
          avatar: client.avatar?.[0],
        }))
      : [
          {
            text: t('testimonial1.text'),
            author: t('testimonial1.author'),
            role: '',
            company: '',
            position: t('testimonial1.position'),
            avatar: null,
          },
          {
            text: t('testimonial2.text'),
            author: t('testimonial2.author'),
            role: '',
            company: '',
            position: t('testimonial2.position'),
            avatar: null,
          },
          {
            text: t('testimonial3.text'),
            author: t('testimonial3.author'),
            role: '',
            company: '',
            position: t('testimonial3.position'),
            avatar: null,
          },
        ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="bg-brown-dark py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left side - Content */}
          <div className="text-white">
            <h2 className="text-4xl font-bold mb-4">{t('title')}</h2>
            <p className="text-lg mb-8 leading-relaxed">{t('description')}</p>

            {/* Testimonial Content */}
            <div className="relative">
              <div className="flex items-start space-x-6">
                {/* Client Photo */}
                <div className="flex-shrink-0">
                  {testimonials[currentTestimonial].avatar ? (
                    <div className="w-24 h-24 rounded-lg overflow-hidden">
                      <Image
                        src={mediaUrl(testimonials[currentTestimonial].avatar!.url)}
                        alt={testimonials[currentTestimonial].author}
                        width={96}
                        height={96}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-24 h-24 bg-[#A0522D] rounded-lg flex items-center justify-center">
                      <div className="w-20 h-20 bg-[#8B4513] rounded-lg flex items-center justify-center">
                        <span className="text-white text-2xl font-bold">
                          {testimonials[currentTestimonial].author.charAt(0)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Testimonial Text */}
                <div className="flex-1">
                  <blockquote className="text-white text-lg leading-relaxed mb-4">
                    {testimonials[currentTestimonial].text}
                  </blockquote>
                  <div className="text-white">
                    <p className="font-bold text-lg mb-1">
                      {testimonials[currentTestimonial].author}
                    </p>
                    {testimonials[currentTestimonial].role && (
                      <p className="text-sm opacity-90 font-medium mb-1">
                        {testimonials[currentTestimonial].role}
                      </p>
                    )}
                    {testimonials[currentTestimonial].company && (
                      <p className="text-sm opacity-75 italic">
                        {testimonials[currentTestimonial].company}
                      </p>
                    )}
                    {!testimonials[currentTestimonial].role &&
                      !testimonials[currentTestimonial].company && (
                        <p className="text-sm opacity-90">
                          {testimonials[currentTestimonial].position}
                        </p>
                      )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Navigation Arrows */}
          <div className="flex justify-end">
            <div className="flex space-x-4">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 bg-[#8B4513] border-2 border-white rounded-full flex items-center justify-center hover:bg-[#A0522D] transition-colors"
                aria-label="Previous testimonial"
              >
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 bg-white border-2  bg-brown-dark rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                aria-label="Next testimonial"
              >
                <svg
                  className="w-6 h-6 text-brown-dark"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
