'use client';

import { cn } from '@/lib/utils';
import {
  AccentTextColor,
  BODY_TEXT_STYLE,
  MUTED_TEXT_STYLE,
  POSTER_INFO_PANEL_STYLE,
} from '@/utils/theme';
import type { Movie } from '@/service/movieService';
import { convertGenres } from '@/utils/convertGenres';
import { getImages } from '@/utils/getImage';
import { InfoIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { useTranslation } from 'react-i18next';

interface MovieBigPosterProps {
  bigPosterItem: Movie;
}

export default function MovieBigPoster({ bigPosterItem }: MovieBigPosterProps) {
  const { t, i18n } = useTranslation('common');

  return (
    <div className="relative w-full h-screen">
      <Image
        fill
        src={getImages(bigPosterItem.poster_path)}
        alt={bigPosterItem.title}
        className="z-10"
      />
      {/* for bg gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black to-transparent z-20"></div>
      {/* big poster - info box */}
      <div
        className={cn(
          'absolute top-1/2 left-4 w-3/4 md:w-1/2 min-h-48 max-h-full z-30 p-6 flex flex-col',
          POSTER_INFO_PANEL_STYLE
        )}
      >
        <h2
          className="text-2xl font-bold"
          style={{ textShadow: AccentTextColor }}
        >
          {bigPosterItem.title}
        </h2>
        <h5 className={cn('mb-4', MUTED_TEXT_STYLE)}>
          {bigPosterItem.original_title}
        </h5>
        <p className={cn('line-clamp-6', BODY_TEXT_STYLE)}>
          {bigPosterItem.overview}
        </p>
        <p className={cn('mt-4', BODY_TEXT_STYLE)}>
          {t('detail.genre')} :{' '}
          {convertGenres(bigPosterItem.genre_ids, i18n.language)}
        </p>
        <Link
          className="mt-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/10 text-foreground transition-colors hover:bg-white/20 hover:text-brand"
          href={`/movie/detail/${bigPosterItem.id}`}
        >
          <InfoIcon className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
