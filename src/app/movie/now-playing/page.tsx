import PageHeading from '@/components/custom/PageHeading';
import Content from '@/features/movie/content';
import { getNowPlayingMovies } from '@/service/movieService';

export default async function Page() {
  const data = await getNowPlayingMovies();

  return (
    <div className="flex flex-col bg-background">
      <PageHeading>Movie : Now Playing</PageHeading>
      <Content data={data} type="now-playing" />
    </div>
  );
}
