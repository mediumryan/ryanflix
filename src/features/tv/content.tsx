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
import { Loader } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import type { Tv } from '@/service/tvShowService';

interface ContentProps {
  data: Tv[];
  type: string;
}

export default function Content({ data, type }: ContentProps) {
  const [dataArr, setDataArr] = useState<Tv[]>([]);
  const [page, setPage] = useState(2);
  const [isLoadedList, setIsLoadedList] = useState<boolean[]>([]);

  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.25,
  });

  useEffect(() => {
    if (dataArr.length === 0) {
      setDataArr(data);
      setIsLoadedList(Array(data.length).fill(false));
    }
  }, [data, dataArr.length]);

  useEffect(() => {
    const reqType =
      type === 'airing-today'
        ? 'getAiringToday'
        : type === 'popular'
          ? 'getPopular'
          : 'getTopRated';
    const getData = async () => {
      setPage((pre) => pre + 1);
      const res = await fetch(`/api/tv/getAiringToday/${page}`);
      const data = await res.json();
      setDataArr((pre) => {
        const newData = [...pre, ...data];
        return newData;
      });
      setIsLoadedList((prev) => [
        ...prev,
        ...Array(data.length).fill(false),
      ]);
    };
    if (inView) {
      getData();
    }
  }, [inView, page, type]);

  return (
    <div
      id={`tv-content-${type}`}
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 px-6 mb-12 md:px-24 md:pb-24"
    >
      {dataArr.map((item, index) => (
        <Card key={item.id}>
          <CardContent className={POSTER_CARD_STYLE}>
            <Link href={`/tv/detail/${item.id}`}>
              {!isLoadedList[index] && (
                <>
                  <div className={POSTER_SKELETON_STYLE}></div>
                  <div className="w-full h-full flex items-center justify-center">
                    <Loader className="animate-spin text-brand" size={40} />
                  </div>
                </>
              )}
              <Image
                fill
                className={cn(
                  POSTER_IMAGE_STYLE,
                  isLoadedList[index] ? 'opacity-100' : 'opacity-0'
                )}
                src={getImages(item.poster_path || item.backdrop_path)}
                alt={item.name ? item.name : 'No title'}
                onLoad={() => {
                  setIsLoadedList((prev) => {
                    const newArr = [...prev];
                    newArr[index] = true;
                    return newArr;
                  });
                }}
              />
              <div className={POSTER_OVERLAY_STYLE}>
                <h4
                  className={POSTER_TITLE_STYLE}
                  style={{ textShadow: AccentTextColor }}
                >
                  {item.title}({item.vote_average?.toFixed(1)})
                </h4>
              </div>
            </Link>
          </CardContent>
        </Card>
      ))}
      <div ref={ref} className="w-full h-12"></div>
    </div>
  );
}
