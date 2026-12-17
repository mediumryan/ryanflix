'use client';

import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import type { Movie } from '@/service/movieService';
import type { Tv } from '@/service/tvShowService';
import { getImages } from '@/utils/getImage';
import { AccentTextColor, SECTION_HEADING_STYLE } from '@/utils/theme';
import Autoplay from 'embla-carousel-autoplay';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface HomeCarouselProps {
  type: string;
  data: Movie[] | Tv[];
}

function CarouselImage({
  src,
  alt,
  href,
}: {
  src: string;
  alt: string;
  href: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <Link
      className="rounded-lg w-[250px] h-[300px] md:w-[300px] md:h-[400px] flex justify-center items-center bg-background relative"
      href={href}
    >
      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900 rounded-lg animate-pulse">
          <Loader2 className="w-8 h-8 text-brand animate-spin" />
        </div>
      )}
      <img
        className={`rounded-lg w-full h-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
      />
    </Link>
  );
}

export function HomeCarousel({ type, data }: HomeCarouselProps) {
  const { t } = useTranslation('common');

  return (
    <div>
      <div className="opacity-90 md:opacity-70 hover:opacity-100 transition-opacity duration-300">
        <h2
          className={cn(SECTION_HEADING_STYLE, 'text-center')}
          style={{ textShadow: AccentTextColor }}
        >
          {type === 'movie' ? t('nav.movies') : t('nav.tvShows')}
        </h2>
        <Carousel
          className="w-full max-w-xs m-4 rounded-lg overflow-hidden"
          plugins={[
            Autoplay({
              delay: 2000,
              stopOnMouseEnter: true,
              stopOnInteraction: false,
            }),
          ]}
          opts={{ loop: true }}
        >
          <CarouselContent>
            {data?.map((item, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="rounded-lg overflow-hidden">
                    <CardContent className="flex aspect-square items-center justify-center">
                      <CarouselImage
                        src={getImages(item.poster_path || item.backdrop_path)}
                        alt={
                          type === 'movie' ? item?.title || '' : item.name || ''
                        }
                        href={type === 'movie' ? '/movie' : '/tv'}
                      />
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </div>
  );
}
