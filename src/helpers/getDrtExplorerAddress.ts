import { InMemoryStore } from '../store/inMemoryStore';

export const getDrtExplorerAddress = () => {
  return InMemoryStore.getInstance().getItem('drtExplorerAddress') ?? '';
};
