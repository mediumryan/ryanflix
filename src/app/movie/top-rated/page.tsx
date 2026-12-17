import PageHeading from '@/components/custom/PageHeading';
import Content from '@/features/movie/content';
import { getTopRatedMovies } from '@/service/movieService';

export default async function Page() {
  const data = await getTopRatedMovies();

  return (
    <div className="flex flex-col bg-background">
      <PageHeading>Movie : Top Rated</PageHeading>
      <Content data={data} type="top-rated" />
    </div>
  );
}
