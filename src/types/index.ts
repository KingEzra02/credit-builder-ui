export interface User {
  id: string;
  fullName: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  fullName: string;
  email: string;
  message: string;
}

export interface Transaction {
  id: string;
  type: 'INCOME' | 'EXPENSE';
  amount: number;
  category: TransactionCategory;
  description?: string;
  date: string;
}

export type TransactionCategory =
  | 'SALARY' | 'FREELANCE' | 'ALLOWANCE' | 'OTHER_INCOME'
  | 'FOOD' | 'TRANSPORT' | 'AIRTIME' | 'ENTERTAINMENT'
  | 'SAVINGS' | 'EDUCATION' | 'RENT' | 'OTHER_EXPENSE';

export interface CreditScore {
  score: number;
  level: CreditLevel;
  breakdown: ScoreBreakdown;
  calculatedAt: string;
}

export type CreditLevel =
  'BEGINNER' | 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM';

export interface ScoreBreakdown {
  baseScore: number;
  savingsScore: number;
  consistencyScore: number;
  streakScore: number;
  incomeScore: number;
}

export interface TransactionRequest {
  type: 'INCOME' | 'EXPENSE';
  amount: number;
  category: TransactionCategory;
  description?: string;
  date: string;
}

export interface LoanApplication {
  id: string;
  amountRequested: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  decisionReason: string;
  creditScoreAtApplication: number;
  appliedAt: string;
}

export interface Reward {
  id: string;
  badgeName: string;
  badgeType: 'FIRST_TRANSACTION' | 'CONSISTENT_SAVER' | 'SCORE_MILESTONE' | 'STREAK_WEEK' | 'PLATINUM_TIER';
  streakCount: number;
  earnedAt: string;
}