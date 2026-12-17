'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';

export default function Search() {
  const { t } = useTranslation('common');
  const [search, setSearch] = useState('');
  const router = useRouter();

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const keyword = search.trim();
    if (!keyword) return;

    router.push(`/search?keyword=${encodeURIComponent(keyword)}`);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="flex w-full max-w-2xl items-center gap-3 px-6"
    >
      <input
        aria-label={t('nav.search')}
        className="h-12 flex-1 rounded-md border border-white/10 bg-white/5 px-4 text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:border-brand"
        type="text"
        placeholder={t('nav.searchPlaceholder')}
        value={search}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          setSearch(e.currentTarget.value);
        }}
      />
      <Button
        type="submit"
        className="h-12 bg-brand px-6 font-semibold text-brand-foreground hover:bg-brand-strong"
      >
        {t('nav.search')}
      </Button>
    </form>
  );
}
