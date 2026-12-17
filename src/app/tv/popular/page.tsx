import PageHeading from '@/components/custom/PageHeading';
import Content from '@/features/tv/content';
import { getPopularTvShows } from '@/service/tvShowService';

export default async function Page() {
  const data = await getPopularTvShows();

  return (
    <div className="flex flex-col bg-background">
      <PageHeading>TV : Popular</PageHeading>
      <Content data={data} type="popular" />
    </div>
  );
}
