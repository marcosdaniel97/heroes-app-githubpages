import { heroApi } from '../api/hero.api';
import type { Hero } from '../types/hero.interface';

const BASE_URL = import.meta.env.VITE_API_URL;

export const getHeroAction = async (idSlug: string) => {
  const { data } = await heroApi.get<Hero>(`/${idSlug}`);

  return {
    ...data, // copia todas las propiedades (nombre, imagen, category, etc...)
    image: `${BASE_URL}/images/${data.image}`, // modificamos la image por la URL completa
  };
};
