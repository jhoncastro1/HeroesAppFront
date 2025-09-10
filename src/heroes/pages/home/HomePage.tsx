import { useSearchParams } from "react-router";

import HeroStats from "@/components/custom/HeroStats"
import HeroGrid from '../../../components/custom/HeroGrid';
import CustomJumbotron from '../../../components/custom/CustomJumbotron';
import CustomPagination from '../../../components/custom/CustomPagination';
import CustomBreadcrumbs from '../../../components/custom/CustomBreadcrumbs';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import SearchControls from "../search/ui/SearchControls"
import { use, useMemo } from "react";
import { useHeroSummary } from "@/heroes/hooks/useHeroSummary";
import usePaginatedHero from "@/heroes/hooks/usePaginatedHero";
import { FavoriteHeroContext } from "@/heroes/context/FavoriteHeroContext";





export const HomePage = () => {

  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') ?? 'all';
  const page = searchParams.get('page') ?? '1';
  const category = searchParams.get('category') ?? 'all'

  const selectedTab = useMemo(() => {
    const validTabs = ['all', 'favorites', 'heroes', 'villains'];
    return validTabs.includes(activeTab) ? activeTab : 'all';
  }, [activeTab])

  const {data : summary} = useHeroSummary();
  const {data: heroesResponse} = usePaginatedHero(Number(page), category)
  const {favoriteCount, favorites} = use(FavoriteHeroContext)

  return (
    <>
      <>
        {/* Header */}
        <CustomJumbotron
          title="Universo de superHeroes"
          description="Descubre, explora y administra superHeroes"
        />

        {/* Breadcrumbs */}
        <CustomBreadcrumbs currentPage="Super Heroes" />

        {/* Stats Dashboard */}
        <HeroStats />

        {/* Controls */}
        <SearchControls />


        {/* Tabs */}
        <Tabs value={selectedTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all" onClick={() => setSearchParams((prev) => {
              prev.set('tab', 'all');
              prev.set('category', 'all');
              prev.set('page', '1');
              return prev;
            })}>All Characters ({summary?.totalHeroes})</TabsTrigger>

            <TabsTrigger value="favorites" className="flex items-center gap-2" onClick={() => setSearchParams((prev) => {
              prev.set('category', 'favorites');
              prev.set('tab', 'favorites');
              prev.set('page', '1');
              return prev;
            })}>
              Favorites ({favoriteCount})
            </TabsTrigger>

            <TabsTrigger value="heroes" onClick={() => setSearchParams((prev) => {
              prev.set('tab', 'heroes');
              prev.set('category', 'hero');
              prev.set('page', '1');
              return prev;
            })}>Heroes ({summary?.heroCount})</TabsTrigger>

            <TabsTrigger value="villains" onClick={() => setSearchParams((prev) => {
              prev.set('tab', 'villains');
              prev.set('category', 'Villain');
              prev.set('page', '1');
              return prev;
            })}>Villains ({summary?.villainCount})</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <h1>Todos los personajes</h1>
            <HeroGrid heroes={heroesResponse?.heroes ?? []} />
          </TabsContent>

          <TabsContent value="favorites">
            <h1>Favoritos</h1>
            <HeroGrid heroes={favorites} />
          </TabsContent>

          <TabsContent value="heroes">
            <h1>Heroes</h1>
            <HeroGrid heroes={heroesResponse?.heroes ?? []} />
          </TabsContent>

          <TabsContent value="villains">
            <h1>villanos</h1>
            <HeroGrid heroes={heroesResponse?.heroes ?? []} />
          </TabsContent>

        </Tabs>


        {/* Character Grid */}


        {/* Pagination */}
        <CustomPagination totalPages={heroesResponse?.pages ?? 1} />
      </>
    </>
  )
}


export default HomePage