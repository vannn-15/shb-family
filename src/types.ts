export type ScreenId =
  | 'home'
  | 'family-finance'
  | 'family-budget'
  | 'family-goals'
  | 'family-members'
  | 'step2cash'
  | 'step2cash-challenge'
  | 'step2cash-rewards'
  | 'health-connect'
  | 'rewards-center'
  | 'badges'
  | 'investplay'
  | 'investplay-portfolio'
  | 'investplay-detail'
  | 'investplay-compare'
  | 'profile';

export type NavTab = 'home' | 'family-finance' | 'step2cash' | 'investplay' | 'profile';

export type ProfileOption = 'Gia đình Minh Anh' | 'Hồ sơ Minh Anh' | 'Bé Bảo Ngọc';

export interface FamilyMember {
  id: string;
  name: string;
  role: 'Chủ gia đình' | 'Phụ huynh' | 'Con';
  age?: number;
  avatarUrl?: string;
  initials?: string;
  monthlySpent?: number;
  allowanceLimit?: number;
  allowanceUsed?: number;
  personalGoal?: {
    title: string;
    saved: number;
    target: number;
  };
  weeklyAllowance?: {
    used: number;
    limit: number;
  };
}

export interface BudgetCategory {
  id: string;
  name: string;
  icon: string;
  spent: number;
  limit: number;
  tone: 'warning' | 'secondary' | 'success';
}

export interface SavingsGoal {
  id: string;
  title: string;
  category: 'Du lịch' | 'Giáo dục' | 'Quỹ dự phòng';
  subtitle: string;
  deadline: string;
  saved: number;
  target: number;
  icon: string;
  tone: 'success' | 'secondary' | 'warning';
  contributionAmount?: number;
startDate?: string;
endDate?: string;
}

export interface TransactionItem {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  type: 'expense' | 'income';
  icon: string;
}

export interface RewardItem {
  id: string;
  title: string;
  category: 'Ưu đãi SHB' | 'Mua sắm' | 'Ăn uống' | 'Sức khỏe';
  cost: number;
  subtitle?: string;
  icon: string;
  tone: 'primary' | 'secondary' | 'success';
}

export interface RedemptionHistoryItem {
  id: string;
  title: string;
  date: string;
  status: string;
  points: number;
}

export interface StockInfo {
  ticker: string;
  name: string;
  sector: 'Ngân hàng' | 'Công nghệ' | 'Tiêu dùng';
  price: number;
  openPrice: number;
  highPrice: number;
  lowPrice: number;
  changeAmount: number;
  changePercent: number;
  costBasis: number;
  shares: number;
  sparklinePoints: string;
  chartPoints: string;
  description: string;
  badgeStyle: 'primary' | 'secondary' | 'tertiary';
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  tone: 'success' | 'tertiary' | 'secondary' | 'primary';
  unlocked: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  icon: string;
}
