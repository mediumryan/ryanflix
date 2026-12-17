import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';
import { AccentTextColor, PAGE_HEADING_STYLE } from '@/utils/theme';

interface PageHeadingProps {
  children: ReactNode;
  className?: string;
}

/**
 * 페이지 최상단 제목.
 * 목록/검색 결과처럼 화면마다 반복되는 제목은 이 컴포넌트로만 만든다.
 * (이탤릭 + 브랜드 레드 글로우 + 가운데 정렬)
 */
export default function PageHeading({ children, className }: PageHeadingProps) {
  return (
    <div className={cn('mb-12 mt-24 px-6 text-center', className)}>
      <h2
        className={PAGE_HEADING_STYLE}
        style={{ textShadow: AccentTextColor }}
      >
        {children}
      </h2>
    </div>
  );
}
