'use client';

import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import { getImages } from '@/utils/getImage';
import {
  AccentTextColor,
  POSTER_CARD_STYLE,
  POSTER_IMAGE_STYLE,
  POSTER_OVERLAY_STYLE,
  POSTER_TITLE_STYLE,
  SECTION_HEADING_STYLE,
} from '@/utils/theme';
import { PlayCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { Movie } from '@/service/movieService';

interface ContentSliderProps {
  subTitle: string;
  link: string;
  data: Movie[];
}

export default function ContentSlider({
  subTitle,
  link,
  data,
}: ContentSliderProps) {
  return (
    <div className="bg-background w-full py-2">
      <Link
        className="group flex items-center w-48 pt-2"
        href={`/movie/${link}`}
      >
        <h3
          className={cn(SECTION_HEADING_STYLE, 'ml-2')}
          style={{ textShadow: AccentTextColor }}
        >
          {subTitle}
        </h3>
        <PlayCircle className="transition-transform duration-300 group-hover:scale-110" />
      </Link>
      <div className="w-full flex justify-center">
        <Carousel className="w-7/12 md:w-11/12">
          <CarouselContent className="-ml-1">
            {data.map((item, index) => (
              <CarouselItem
                key={index}
                className="pl-1 md:basis-1/3 lg:basis-1/6"
              >
                <div className="p-1">
                  <Card>
                    <CardContent className={POSTER_CARD_STYLE}>
                      <Link href={`/movie/detail/${item.id}`}>
                        <Image
                          fill
                          className={POSTER_IMAGE_STYLE}
                          src={getImages(
                            item.poster_path || item.backdrop_path
                          )}
                          alt={item.title}
                        />
                        <div className={POSTER_OVERLAY_STYLE}>
                          <h4
                            className={POSTER_TITLE_STYLE}
                            style={{ textShadow: AccentTextColor }}
                          >
                            {item.title}({item.vote_average.toFixed(1)})
                          </h4>
                        </div>
                      </Link>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </div>
  );
}
