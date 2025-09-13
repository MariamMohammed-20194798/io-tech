'use client';
import Image from 'next/image';
import { mediaUrl } from '@/lib/media';

export default function Team({
  team,
}: {
  team: {
    id: number;
    documentId: string;
    name: string;
    role: string;
    photo:
      | {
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
          };
        }[]
      | null;
  }[];
}) {
  return (
    <section id="team">
      <h2>Our Team</h2>
      <ul>
        {team.map((m) => {
          const photo = m.photo?.[0];
          return (
            <li key={m.id}>
              {photo ? (
                <Image src={mediaUrl(photo.url)} alt={m.name} width={160} height={160} />
              ) : null}
              <div>{m.name}</div>
              <small>{m.role}</small>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
