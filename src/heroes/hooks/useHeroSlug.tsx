import { useQuery } from '@tanstack/react-query';
import { getHeroAction } from '../actions/get-hero.action';

export const useHeroSlug = (idSlug: string) => {
  // Query para saber la informacion de un heroe
  return useQuery({
    queryKey: ['heroe', idSlug],
    queryFn: () => getHeroAction(idSlug),
    retry: false,
  });
};
