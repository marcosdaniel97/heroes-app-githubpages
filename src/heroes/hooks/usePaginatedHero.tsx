import { useQuery } from '@tanstack/react-query';

import { getHeroesByPageAction } from '../actions/get-heroes-by-page.actions';

// Query que me trae la información de url del buscador
export const usePaginatedHero = (
  page: number,
  limit: number,
  category = 'all'
) => {
  return useQuery({
    // estos queryKey se utilizan para que TANSTACK QUERY entienda que es una peticion diferente. Utiliza el querykey para cachear los datos
    queryKey: ['heroes', { page, limit, category }], // "nivel de detalle" : ['heroes', 'page', 1]. Si no son posicionales va entre {}
    queryFn: () => getHeroesByPageAction(+page, +limit, category), // los argumentos de la funcion tienen que ser parte del querykey
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
};
