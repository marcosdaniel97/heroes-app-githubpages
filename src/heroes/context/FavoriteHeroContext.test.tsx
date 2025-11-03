// Lo que hicimos aqui fue crear un sujeto de pruebas que consumia el contexto
import { use } from 'react';
import { describe, expect, test, beforeEach } from 'vitest';
import {
  FavoriteHeroContext,
  FavoriteHeroProvider,
} from './FavoriteHeroContext';
import { fireEvent, render, screen } from '@testing-library/react';
import type { Hero } from '../types/hero.interface';

const mockHero = {
  id: '1',
  name: 'Batman',
} as Hero;

// Elevemos un nivel arriba para evaluar, creamos testocomponent que depende del contexto. TestComponent debe estar dentro del
// provider que esta en render.
// Evaluamos ese componente que consume ese contexto
const TestComponent = () => {
  const { favoriteCount, favorites, isFavorite, toggleFavorite } =
    use(FavoriteHeroContext);

  return (
    <div>
      <div data-testid="favorite-count">{favoriteCount}</div>

      <div data-testid="favorite-list">
        {favorites.map((hero) => (
          <div key={hero.id} data-testid={`hero-${hero.id}`}>
            {hero.name}
          </div>
        ))}
      </div>
      <button
        data-testid="toggle-favorite"
        onClick={() => toggleFavorite(mockHero)}
      >
        ToggleFavorite
      </button>
      <div data-testid="is-favorite">{isFavorite(mockHero).toString()}</div>
    </div>
  );
};

// Creamos un componente que use el contexto
const renderContextTest = () => {
  return render(
    <FavoriteHeroProvider>
      <TestComponent />
    </FavoriteHeroProvider>
  );
};

describe('FavoriteHeroContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('should initialize with defaults values', () => {
    renderContextTest();

    screen.debug();

    expect(screen.getByTestId('favorite-count').textContent).toBe('0');
    expect(screen.getByTestId('favorite-list').children.length).toBe(0);
  });

  test('should add hero to favorites when toggleFavorite is called with new Hero', () => {
    renderContextTest();

    const button = screen.getByTestId('toggle-favorite');

    fireEvent.click(button);

    screen.debug();

    expect(screen.getByTestId('favorite-count').textContent).toBe('1');
    expect(screen.getByTestId('is-favorite').textContent).toBe('true');
    expect(screen.getByTestId('hero-1').textContent).toBe('Batman');
    expect(localStorage.getItem('favorites')).toBe(
      '[{"id":"1","name":"Batman"}]'
    );
    //console.log(localStorage.getItem('favorites'));
  });

  test('should remove hero when toggleFavorite is called', () => {
    //localStorage.clear();
    console.log(localStorage.getItem('favorites')); // nos cercioramos que este limpio el localstorage
    localStorage.setItem('favorites', JSON.stringify([mockHero]));

    renderContextTest();
    expect(screen.getByTestId('favorite-count').textContent).toBe('1');
    expect(screen.getByTestId('is-favorite').textContent).toBe('true');
    expect(screen.getByTestId('hero-1').textContent).toBe('Batman');

    const button = screen.getByTestId('toggle-favorite');
    fireEvent.click(button);

    expect(screen.getByTestId('favorite-count').textContent).toBe('0');
    expect(screen.getByTestId('is-favorite').textContent).toBe('false');
    expect(screen.queryByTestId('hero-1')).toBeNull();

    //console.log(localStorage.getItem('favorites'));
  });
});
