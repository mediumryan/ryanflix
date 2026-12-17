// ryanflix 공통 스타일 토큰
// 화면이 달라도 같은 역할이면 같은 값을 쓴다.
//  - 배경: bg-background, 겹치는 패널: bg-black/xx + border-white/10 (+ backdrop-blur)
//  - 포인트: text-brand / bg-brand / hover:bg-brand-strong
//  - 중립 텍스트: text-foreground, text-foreground/60 (보조)
//  - 제목: 페이지/섹션 제목은 이탤릭 + 브랜드 레드 글로우, 작품 제목은 곧은 글꼴

/** 제목에 얹는 브랜드 레드 텍스트 글로우 (textShadow 값) */
export const AccentTextColor = 'rgb(239, 68, 68) 0.5px 0 6px';

/** 페이지 최상단 제목 (목록/검색 결과) - PageHeading 컴포넌트에서 사용 */
export const PAGE_HEADING_STYLE = 'text-2xl font-bold italic';

/** 섹션 제목 (홈 캐러셀, 슬라이더) */
export const SECTION_HEADING_STYLE = 'text-lg font-bold italic';

/** 포스터 카드 (목록/슬라이더 공통) */
export const POSTER_CARD_STYLE =
  'group relative flex aspect-square items-center justify-center p-2 origin-bottom duration-300 hover:-translate-y-4';

/** 포스터 이미지 (hover 시 흐려지면서 제목이 드러난다) */
export const POSTER_IMAGE_STYLE =
  'rounded-lg transition-opacity duration-300 group-hover:opacity-15';

/** 포스터 위에 겹치는 제목 영역 */
export const POSTER_OVERLAY_STYLE =
  'absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center text-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100';

/** 포스터 위 작품 제목 */
export const POSTER_TITLE_STYLE = 'text-xl';

/** 포스터 로딩 중 자리 표시자 (라이트 그레이 대신 다크 서페이스) */
export const POSTER_SKELETON_STYLE =
  'absolute inset-0 z-10 flex flex-col items-center justify-center rounded-lg bg-zinc-900 animate-pulse';

/** 상세 페이지의 유리 패널 (배경 포스터가 비치는 톤) */
export const GLASS_PANEL_STYLE =
  'rounded-2xl border border-white/10 bg-black/35 shadow-2xl backdrop-blur-md';

/** 포스터 위 정보 박스 (텍스트 가독성을 위해 조금 더 진한 톤) */
export const POSTER_INFO_PANEL_STYLE =
  'rounded-2xl border border-white/10 bg-black/70 shadow-2xl backdrop-blur-md';

/** 본문 톤 (개요, 장르 등) */
export const BODY_TEXT_STYLE = 'text-sm leading-6 text-foreground/80';

/** 보조 톤 (원제, 라벨) */
export const MUTED_TEXT_STYLE = 'text-sm text-foreground/60';
