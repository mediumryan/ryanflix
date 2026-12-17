import PageHeading from '@/components/custom/PageHeading';
import Content from '@/features/tv/content';
import { getTopRatedTvShows } from '@/service/tvShowService';

export default async function Page() {
  const data = await getTopRatedTvShows();

  return (
    <div className="flex flex-col bg-background">
      <PageHeading>TV : Top Rated</PageHeading>
      <Content data={data} type="top-rated" />
    </div>
  );
}
