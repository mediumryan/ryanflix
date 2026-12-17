import PageHeading from '@/components/custom/PageHeading';
import Content from '@/features/tv/content';
import { getAiringTodayTvShows } from '@/service/tvShowService';

export default async function Page() {
  const data = await getAiringTodayTvShows();

  return (
    <div className="flex flex-col bg-background">
      <PageHeading>TV : Airing Today</PageHeading>
      <Content data={data} type="airing-today" />
    </div>
  );
}
