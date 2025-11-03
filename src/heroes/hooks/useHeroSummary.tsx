import { useQuery } from '@tanstack/react-query';
import { getSummaryAction } from '../actions/get-summary.action';

export const useHeroSummary = () => {
  // Query para saber la informacion total de heroes y villanos, mas fuerte, etc...
  return useQuery({
    queryKey: ['summary-information'],
    queryFn: () => getSummaryAction(),
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
};
