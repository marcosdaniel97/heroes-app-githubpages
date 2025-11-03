import { describe, expect, test } from 'vitest';
import AxiosMockAdapter from 'axios-mock-adapter';

import { getHeroesByPageAction } from './get-heroes-by-page.actions';
import { heroApi } from '../api/hero.api';
import { beforeEach } from 'node:test';

const BASE_URL = import.meta.env.VITE_API_URL;

describe('getHeroesByPageAction', () => {
  const heroesApiMock = new AxiosMockAdapter(heroApi); // para simular peticiones y definir respuestas simuladas

  beforeEach(() => {
    heroesApiMock.reset(); // limpia las respuestas falsas que haya definido
  });

  test('should return default values', async () => {
    // configuramos la respuesta simulada
    heroesApiMock.onGet('/').reply(200, {
      total: 10,
      pages: 2,
      heroes: [
        {
          image: '1.jpg',
        },
        {
          image: '2.jpg',
        },
      ],
    });

    const response = await getHeroesByPageAction(5);
    //console.log(response);
    expect(response).toStrictEqual({
      total: 10,
      pages: 2,
      heroes: [
        { image: `${BASE_URL}/images/1.jpg` },
        { image: `${BASE_URL}/images/2.jpg` },
      ],
    });
  });

  test('should return the correct heroes when page is not a number', async () => {
    const responseObject = {
      total: 10,
      page: 1,
      heroes: [],
    };

    heroesApiMock.onGet('/').reply(200, responseObject);
    heroesApiMock.resetHistory();

    await getHeroesByPageAction('abc' as unknown as number);
    const params = heroesApiMock.history.get[0].params;
    //console.log(request);
    expect(params).toStrictEqual({ limit: 6, offset: 0, category: 'all' }); // Esto confirmaría que la función cambia 'abc' por 1
  });

  test('should return the correct heroes when page is string number', async () => {
    const responseObject = {
      total: 10,
      page: 1,
      heroes: [],
    };

    heroesApiMock.onGet('/').reply(200, responseObject);
    heroesApiMock.resetHistory();

    await getHeroesByPageAction('5' as unknown as number);
    const params = heroesApiMock.history.get[0].params;
    //console.log(request);
    expect(params).toStrictEqual({ limit: 6, offset: 24, category: 'all' }); // Esto confirmaría que la función cambia 'abc' por 1
  });

  test('should call the api with correct params', async () => {
    heroesApiMock.resetHistory();
    await getHeroesByPageAction(2, 10, 'heroes');
    const params = heroesApiMock.history.get[0].params;
    //console.log(params);
    // Probamos que nuestra api sea llamada con los argumentos esperados
    expect(params).toStrictEqual({ limit: 10, offset: 10, category: 'heroes' });
  });
});
