import { InMemoryStore } from '../store/inMemoryStore';

export const getDrtChainId = () => {
  return InMemoryStore.getInstance().getItem('drtChainId') ?? '';
};
