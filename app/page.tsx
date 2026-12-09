import { getAllPlants } from '@/lib/guides';
import { HomeGallery } from './_components/HomeGallery/HomeGallery';

export default function HomePage() {
  const plants = getAllPlants();

  return <HomeGallery plants={plants} />;
}
