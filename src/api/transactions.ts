import api from './axios';
import type { Transaction, TransactionRequest, CreditScore } from '../types';

export const logTransaction = async (
  data: TransactionRequest
): Promise<Transaction> => {
  const res = await api.post('/transactions', data);
  return res.data;
};

export const getTransactions = async (): Promise<Transaction[]> => {
  const res = await api.get('/transactions');
  return res.data;
};

export const getCreditScore = async (): Promise<CreditScore> => {
  const res = await api.get('/transactions/score');
  return res.data;
};