'use client';
import Image from 'next/image';
import { mediaUrl } from '@/lib/media';

export default function Clients({
  clients,
}: {
  clients: {
    id: number;
    documentId: string;
    name: string;
    testimonial: {
      type: string;
      children: {
        type: string;
        text: string;
      }[];
    }[];
    caseStudyUrl: string;
    logo: {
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
  }[];
}) {
  return (
    <section id="clients">
      <h2>Clients</h2>
      <ul>
        {clients.map((client) => {
          const logo = client.logo?.[0]; // Get the first logo from the array
          return (
            <li key={client.documentId}>
              {logo ? (
                <Image
                  src={mediaUrl(logo.url)}
                  alt={client.name}
                  width={140}
                  height={140}
                />
              ) : null}
              <div>{client.name}</div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
