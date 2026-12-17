'use client';

import { Menu, SearchIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AccentTextColor } from '@/utils/theme';
import { LanguageSelector } from './LanguageSelector';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '../ui/hover-card';

const NAV_GROUP_STYLE = `group flex items-center md:w-fit md:min-w-[72px] justify-center`;
const MAIN_BTN_STYLE = `w-64 md:w-full flex-1 rounded-md text-center text-brand text-sm font-bold px-2 py-1 whitespace-nowrap group-hover:bg-foreground group-hover:text-background data-[state=open]:bg-foreground data-[state=open]:text-background transition-colors`;
const SUB_BTN_WRAPPER_STYLE = `hidden md:flex flex-col gap-0.5 border-none w-[fit-content] bg-transparent p-1 rounded-md`;
const SUB_BTN_STYLE = `text-brand text-sm font-bold px-3 py-1.5 rounded-md hover:text-background hover:bg-foreground transition-colors`;

export function Navigation() {
  const pathName = usePathname();
  const { t } = useTranslation('common');

  const [open, setOpen] = useState(false);
  const [searchWord, setSearchWord] = useState('');

  const links = [
    [
      { link: '/movie/now-playing', label: t('nav.nowPlaying') },
      { link: '/movie/popular', label: t('nav.popular') },
      { link: '/movie/top-rated', label: t('nav.topRated') },
    ],
    [
      { link: '/tv/airing-today', label: t('nav.airingToday') },
      { link: '/tv/popular', label: t('nav.popular') },
      { link: '/tv/top-rated', label: t('nav.topRated') },
    ],
  ];

  useEffect(() => {
    setOpen(false);
  }, [pathName]);

  return (
    <nav
      className={`w-full p-2 pb-4 bg-black/90 absolute top-0 left-0 z-50 flex flex-col md:flex-row items-center justify-between gap-3 md:gap-0 md:bg-transparent transition-colors duration-300`}
    >
      <div className="flex flex-col items-center md:flex-row gap-2 md:gap-8 ml-2">
        <Link
          href="/"
          className="w-fit text-xl text-center italic font-bold tracking-[-1.5px] text-brand"
          style={{ textShadow: AccentTextColor }}
        >
          RYANFLIX
        </Link>
        <div
          className={`${open ? 'flex' : 'hidden'} flex-col md:flex md:flex-row items-center gap-2 md:gap-4`}
        >
          {/* Movies 메뉴 */}
          <div className={NAV_GROUP_STYLE}>
            <HoverCard openDelay={0} closeDelay={150}>
              <HoverCardTrigger asChild>
                <Link
                  href="/movie"
                  className={`${MAIN_BTN_STYLE} ${pathName.includes('/movie') ? 'bg-foreground text-background' : ''}`}
                >
                  {t('nav.movies')}
                </Link>
              </HoverCardTrigger>
              <HoverCardContent
                className={SUB_BTN_WRAPPER_STYLE}
                align="start"
                sideOffset={0}
              >
                {links[0].map((item, index) => (
                  <Link
                    key={`movie_${index}`}
                    href={item.link}
                    className={`${SUB_BTN_STYLE} ${pathName === item.link ? 'bg-foreground text-background' : ''}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </HoverCardContent>
            </HoverCard>
          </div>

          {/* TV Shows 메뉴 */}
          <div className={NAV_GROUP_STYLE}>
            <HoverCard openDelay={0} closeDelay={150}>
              <HoverCardTrigger asChild>
                <Link
                  href="/tv"
                  className={`${MAIN_BTN_STYLE} ${pathName.includes('/tv') ? 'bg-foreground text-background' : ''}`}
                >
                  {t('nav.tvShows')}
                </Link>
              </HoverCardTrigger>
              <HoverCardContent
                className={SUB_BTN_WRAPPER_STYLE}
                align="start"
                sideOffset={0}
              >
                {links[1].map((item, index) => (
                  <Link
                    key={`tv_${index}`}
                    href={item.link}
                    className={`${SUB_BTN_STYLE} ${pathName === item.link ? 'bg-foreground text-background' : ''}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </HoverCardContent>
            </HoverCard>
          </div>
        </div>
        {/* 검색 */}
        <Link
          href={`/search/`}
          className={`${open ? 'flex' : 'hidden'} md:flex text-brand text-sm items-center gap-1 transition duration-300 hover:scale-105 hover:opacity-75`}
        >
          <SearchIcon width={14} />
          <span>{t('nav.search')}</span>
        </Link>
      </div>

      <LanguageSelector open={open} />

      <Menu
        className="absolute top-2 right-4 hover:text-brand md:hidden cursor-pointer"
        onClick={() => setOpen(!open)}
      />
    </nav>
  );
}
