import { InMemoryStore } from '../store/inMemoryStore';

export const getDrtApiURL = () => {
  return InMemoryStore.getInstance().getItem('drtApiURL') ?? '';
};
