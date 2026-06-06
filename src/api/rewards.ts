import api from './axios';

export const getMyRewards = async () => {
  const res = await api.get('/rewards/me');
  return res.data;
};