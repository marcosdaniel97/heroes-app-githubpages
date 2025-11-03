import {
  createContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from 'react';
import type { Hero } from '../types/hero.interface';

interface FavoriteHeroContext {
  // State
  favorites: Hero[];
  favoriteCount: number;

  // Methods
  isFavorite: (hero: Hero) => boolean; // determina si esta en nuestro arreglo o no
  toggleFavorite: (hero: Hero) => void;
}

export const FavoriteHeroContext = createContext({} as FavoriteHeroContext); // Este crea el contexto

const getFavoritesFromLocalStorage = (): Hero[] => {
  const favorites = localStorage.getItem('favorites');
  return favorites ? JSON.parse(favorites) : [];
};

export const FavoriteHeroProvider = ({ children }: PropsWithChildren) => {
  // Este crea el proveedor

  const [favorites, setFavorites] = useState<Hero[]>(
    getFavoritesFromLocalStorage()
  );

  // agrega o elimina un heroe de favorites
  const toggleFavorite = (hero: Hero) => {
    const heroExist = favorites.find((h) => h.id === hero.id); // Busca si ya esta en la lista de favoritos

    if (heroExist) {
      const newFavorites = favorites.filter((h) => h.id !== hero.id);
      setFavorites(newFavorites);
      return;
    }

    setFavorites([...favorites, hero]);
  };

  // busca si está en favoritos
  const isFavorite = (hero: Hero) => {
    return favorites.some((h) => h.id === hero.id); // la funcion some devuelve true con el primer elemento que encuentra
  };

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites)); // los grabamos
  }, [favorites]);

  // retorna el proveedor del contexto
  return (
    <FavoriteHeroContext
      // value: {...} ES LO QUE SE COMPARTE CON TODOS LOS HIJOS
      value={{
        // State
        favoriteCount: favorites.length,
        favorites: favorites,
        // Methods
        isFavorite: isFavorite, // (hero:Hero) => favorites.some((h) => h.id === hero.id) - Es mas corto
        toggleFavorite: toggleFavorite,
      }}
    >
      {children}
    </FavoriteHeroContext>
  );
};
