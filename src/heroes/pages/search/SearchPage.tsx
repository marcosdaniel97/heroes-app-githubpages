import { CustomJumbotron } from '@/components/custom/CustomJumbotron';
import { HeroStats } from '@/heroes/components/HeroStats';
import { SearchControls } from './ui/SearchControls';
import { CustomBreadcumbs } from '@/components/custom/CustomBreadcumbs';
import { HeroGrid } from '@/heroes/components/HeroGrid';
import { useSearchParams } from 'react-router';
import { searchHeroesAction } from '@/heroes/actions/search-hero-action';
import { useQuery } from '@tanstack/react-query';

export const SearchPage = () => {
  const [searchParams] = useSearchParams();
  // Obtenemos valores de la URL
  const name = searchParams.get('name') ?? undefined;
  const strength = searchParams.get('strength') ?? undefined;

  // TODO: USAR USEQUERY
  //renombramos data por heroes y valor por defecto un arreglo vacío
  const { data: heroes = [] } = useQuery({
    queryKey: ['search', { name, strength }], // si cambia hace una nueva consulta al servidor con el codigo de abajo
    queryFn: () => searchHeroesAction({ name, strength }),
    staleTime: 1000 * 60 * 5,
  });

  return (
    <>
      <CustomJumbotron
        title="Búsqueda de Super Héroes"
        description="Descubre, explora y administra super heroes y villanos"
      />

      <CustomBreadcumbs
        currentPage="Buscador de héroes"
        /* breadcrumbs={[
          { label: 'Home1', to: '/' },
          { label: 'Home2', to: '/' },
          { label: 'Home3', to: '/' },
        ]} */
      />
      {/* Stats Dashboard */}
      {<HeroStats />}

      {/* Filter and search */}
      <SearchControls />

      <HeroGrid heroes={heroes} />
    </>
  );
};

export default SearchPage;
