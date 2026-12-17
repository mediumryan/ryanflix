'use client';

import { useTranslation } from 'react-i18next';

import PageHeading from './PageHeading';

interface SearchResultLabelProps {
  dataLength: number;
  keyword: string;
}

const SearchResultLabel = ({ dataLength, keyword }: SearchResultLabelProps) => {
  const { i18n } = useTranslation();

  return (
    <PageHeading className="mb-6 mt-16">
      {dataLength > 0
        ? i18n.t('search.results', { keyword })
        : i18n.t('search.noResults', { keyword })}
    </PageHeading>
  );
};

export default SearchResultLabel;
