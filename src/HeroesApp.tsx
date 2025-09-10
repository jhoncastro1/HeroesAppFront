import { RouterProvider } from 'react-router'
import { router } from './router/app.routes';
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import FavoriteHeroProvider from './heroes/context/FavoriteHeroContext';

// Create a client
const queryClient = new QueryClient()

const HeroesApp = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <FavoriteHeroProvider>
        <RouterProvider router={router}></RouterProvider>
        <ReactQueryDevtools initialIsOpen={false} />
      </FavoriteHeroProvider>
    </QueryClientProvider>
  )
}

export default HeroesApp