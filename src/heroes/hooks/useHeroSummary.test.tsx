import type { PropsWithChildren } from 'react';
import { describe, expect, test, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useHeroSummary } from './useHeroSummary';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { getSummaryAction } from '../actions/get-summary.action';
import type { SummaryInformationResponse } from '../types/summary-information.response';

//intercepta las importaciones del archivo '../actions/get-summary.action'. Crea un “mock” (una versión falsa).
// Entonces lo que se hace es mockear el modulo get-summary.action esto evita llamadas reales a la API
vi.mock('../actions/get-summary.action', () => ({
  getSummaryAction: vi.fn(), // reemplazamos la fn real por un mock
}));

//convierte getSummaryAction en una versión “mockeada” con tipo de Vitest
const mockGetSummaryAction = vi.mocked(getSummaryAction);

const tanStackCustomProvider = () => {
  // queryClient maneja toda la caché, las peticiones, los estados (isLoading, isError, etc.)
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });
  // se devuelve una funcion que es en realidad un componente de react, se usa como envoltorio(wraper)
  // Este componente recibe una prop children, que puede ser cualquier contenido JSX dentro”
  return ({ children }: PropsWithChildren) => (
    // retorna un componente Provider que envuelve el hook durante el test
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

describe('useHeroSummary', () => {
  test('should return the initial state (isLoading)', () => {
    // renderHook sirve para ejecutar un hook fuera de un componente real. Hace que el hook useHeroSummary
    // se ejecute dentro de ese contexto de React Query, como si estuviera dentro de tu aplicación real
    const { result } = renderHook(() => useHeroSummary(), {
      wrapper: tanStackCustomProvider(),
    });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.isError).toBe(false);
    expect(result.current.data).toBe(undefined);
    expect(result.current.data).toBeUndefined();
  });

  test('should return success state with data when API call succeeds', async () => {
    // Se define que debe devolver el mock
    const mockSummaryData = {
      totalHeroes: 10,
      strongestHero: {
        id: '1',
        name: 'Superman',
      },
      smartestHero: {
        id: '2',
        name: 'Bruce Wayne',
      },
      heroCount: 18,
      villainCount: 7,
    } as SummaryInformationResponse;

    // Cuando getSummaryAction() sea llamada, debe resolverse exitosamente con el valor mockSummaryData.
    mockGetSummaryAction.mockResolvedValue(mockSummaryData);

    const { result } = renderHook(() => useHeroSummary(), {
      wrapper: tanStackCustomProvider(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.isError).toBe(false);
    expect(mockGetSummaryAction).toHaveBeenCalled();
  });

  test('should return error state when API call fails', async () => {
    const mockError = new Error('Failed to fetch summary'); // error fictici
    mockGetSummaryAction.mockRejectedValue(mockError);

    const { result } = renderHook(() => useHeroSummary(), {
      wrapper: tanStackCustomProvider(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toBeDefined();
    expect(result.current.isLoading).toBe(false);
    expect(mockGetSummaryAction).toHaveBeenCalled();
    expect(result.current.error?.message).toBe('Failed to fetch summary');
  });
});
