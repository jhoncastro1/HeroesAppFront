import CustomJumbotron from '@/components/custom/CustomJumbotron'
import HeroStats from '@/components/custom/HeroStats'
import SearchControls from './ui/SearchControls';
import CustomBreadcrumbs from '../../../components/custom/CustomBreadcrumbs';
import HeroGrid from '../../../components/custom/HeroGrid';
import { useQuery } from '@tanstack/react-query';
import { searchHeroesAction } from '@/heroes/actions/search-heros.actions';
import { useSearchParams } from 'react-router';

const SearchPage = () => {

  const [searchParams] = useSearchParams();

  const name = searchParams.get('name') ?? undefined;

  const strength = searchParams.get('strength') ?? undefined;


  const { data: heroes = [] } = useQuery({
    queryKey: ['search', { name, strength }],
    queryFn: () => searchHeroesAction({ name, strength }), 
    enabled: !!name || !!strength,
    staleTime: 1000 * 60 * 5,
  })

  return (
    <>
      {/* Header */}
      <CustomJumbotron
        title="Busqueda de heroes"
        description="Descubre, explora y administra superHeroes"
      />

      <CustomBreadcrumbs currentPage='Buscador de heroes'
      // breadcrumbs={
      //   [{ label: 'Home', to: '/' }, { label: 'Home2', to: '/' }, { label: 'Home3', to: '/' },]
      // }
      />

      {/* Stats Dashboard */}
      <HeroStats />

      {/* Filter and Search */}
      <SearchControls />


      <HeroGrid heroes={heroes} />
    </>
  )
}

export default SearchPage
