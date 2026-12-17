'use client';

import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { getImages } from '@/utils/getImage';
import {
  AccentTextColor,
  POSTER_CARD_STYLE,
  POSTER_IMAGE_STYLE,
  POSTER_OVERLAY_STYLE,
  POSTER_SKELETON_STYLE,
  POSTER_TITLE_STYLE,
} from '@/utils/theme';
import { Loader2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function SearchItem({ item, link }: { item: any; link: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <Card>
      <CardContent className={POSTER_CARD_STYLE}>
        <Link href={link} className="w-full h-full relative block">
          {!loaded && (
            <div className={POSTER_SKELETON_STYLE}>
              <Loader2 className="w-8 h-8 text-brand animate-spin" />
            </div>
          )}
          <Image
            fill
            className={cn(
              POSTER_IMAGE_STYLE,
              loaded ? 'opacity-100' : 'opacity-0'
            )}
            src={getImages(item.poster_path || item.backdrop_path)}
            alt={item.name || item.title || ''}
            onLoad={() => setLoaded(true)}
          />
          <div className={POSTER_OVERLAY_STYLE}>
            <h4
              className={POSTER_TITLE_STYLE}
              style={{ textShadow: AccentTextColor }}
            >
              {item.media_type === 'movie'
                ? item.title
                : item.media_type === 'tv' && item.name}
              ({item?.vote_average?.toFixed(1)})
            </h4>
          </div>
        </Link>
      </CardContent>
    </Card>
  );
}
