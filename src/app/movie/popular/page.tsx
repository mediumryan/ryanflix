import PageHeading from '@/components/custom/PageHeading';
import Content from '@/features/movie/content';
import { getPopularMovies } from '@/service/movieService';

export default async function Page() {
  const data = await getPopularMovies();

  return (
    <div className="flex flex-col bg-background">
      <PageHeading>Movie : Popular</PageHeading>
      <Content data={data} type="popular" />
    </div>
  );
}
