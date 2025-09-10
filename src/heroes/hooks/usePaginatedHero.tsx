import { useQuery } from "@tanstack/react-query"
import { getHeroesByPage } from "../actions/get-heroes-by-page.action"

const usePaginatedHero = (page: number, category: string = 'all') => {
  return useQuery({
    queryKey: ['heroes', category, page], 
    queryFn: () => getHeroesByPage(page, category),
    staleTime: 1000 * 60 * 5,
  })
}


export default usePaginatedHero
