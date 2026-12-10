import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_BADGES,
  INITIAL_BUDGET_CATEGORIES,
  INITIAL_GOALS,
  INITIAL_MEMBERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_REDEMPTION_HISTORY,
  INITIAL_STOCKS,
  INITIAL_TRANSACTIONS,
} from '../data/initialData';
import {
  BadgeItem,
  BudgetCategory,
  FamilyMember,
  NavTab,
  NotificationItem,
  ProfileOption,
  RedemptionHistoryItem,
  SavingsGoal,
  ScreenId,
  StockInfo,
  TransactionItem,
} from '../types';

interface AppState {
  currentScreen: ScreenId;
  activeProfile: ProfileOption;
  balanceVisible: boolean;
  familyBalance: number;
  monthlyIncome: number;
  monthlyExpense: number;
  members: FamilyMember[];
  budgetCategories: BudgetCategory[];
  goals: SavingsGoal[];
  transactions: TransactionItem[];
  stepsToday: number;
  stepGoal: number;
  step2Points: number;
  headerPoints: number;
  learningXp: number;
  completedLessons: number;
  challenge5kClaimed: boolean;
  challenge7dJoined: boolean;
  appleHealthConnected: boolean;
  googleFitConnected: boolean;
  lastSyncTime: string;
  redemptionHistory: RedemptionHistoryItem[];
  stocks: StockInfo[];
  selectedTicker: string;
  virtualCash: number;
  simulatedTradesCount: number;
  badges: BadgeItem[];
  notifications: NotificationItem[];
}

interface AppContextValue extends AppState {
  navigate: (screen: ScreenId, options?: { ticker?: string }) => void;
  activeNavTab: NavTab;
  setActiveProfile: (profile: ProfileOption) => void;
  toggleBalanceVisible: () => void;
  addTransaction: (tx: Omit<TransactionItem, 'id'>) => void;
  contributeToGoal: (goalId: string, amount: number) => void;
  createGoal: (goal: Omit<SavingsGoal, 'id'>) => void;
  updateBudgetLimit: (categoryId: string, newLimit: number) => void;
  updateMemberAllowance: (memberId: string, newLimit: number) => void;
  removeMember: (memberId: string) => void;
  inviteMember: (name: string, role: 'Phụ huynh' | 'Con', age?: number) => void;
  syncHealthSteps: () => void;
  claim5kChallenge: () => void;
  join7dChallenge: () => void;
  redeemReward: (title: string, cost: number) => { ok: boolean; message: string };
  toggleAppleHealth: () => void;
  toggleGoogleFit: () => void;
  executeSimulatedOrder: (ticker: string, mode: 'buy' | 'sell', qty: number) => { ok: boolean; message: string };
  completeLesson: () => void;
  markNotificationsRead: () => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = 'shb_family_state_v1';

const DEFAULT_STATE: AppState = {
  currentScreen: 'home',
  activeProfile: 'Gia đình Minh Anh',
  balanceVisible: true,
  familyBalance: 125500000,
  monthlyIncome: 45000000,
  monthlyExpense: 28600000,
  members: INITIAL_MEMBERS,
  budgetCategories: INITIAL_BUDGET_CATEGORIES,
  goals: INITIAL_GOALS,
  transactions: INITIAL_TRANSACTIONS,
  stepsToday: 6250,
  stepGoal: 10000,
  step2Points: 18450,
  headerPoints: 2450,
  learningXp: 650,
  completedLessons: 3,
  challenge5kClaimed: false,
  challenge7dJoined: true,
  appleHealthConnected: true,
  googleFitConnected: false,
  lastSyncTime: '07:45 hôm nay',
  redemptionHistory: INITIAL_REDEMPTION_HISTORY,
  stocks: INITIAL_STOCKS,
  selectedTicker: 'SHB',
  virtualCash: 32400000,
  simulatedTradesCount: 2,
  badges: INITIAL_BADGES,
  notifications: INITIAL_NOTIFICATIONS,
};

function getTabForScreen(screen: ScreenId): NavTab {
  if (screen === 'home' || screen === 'rewards-center' || screen === 'badges') return 'home';
  if (
    screen === 'family-finance' ||
    screen === 'family-budget' ||
    screen === 'family-goals' ||
    screen === 'family-members'
  ) {
    return 'family-finance';
  }
  if (
    screen === 'step2cash' ||
    screen === 'step2cash-challenge' ||
    screen === 'step2cash-rewards' ||
    screen === 'health-connect'
  ) {
    return 'step2cash';
  }
  if (
    screen === 'investplay' ||
    screen === 'investplay-portfolio' ||
    screen === 'investplay-detail' ||
    screen === 'investplay-compare'
  ) {
    return 'investplay';
  }
  return 'profile';
}

const AppStateContext = createContext<AppContextValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...DEFAULT_STATE, ...parsed, currentScreen: 'home' };
      }
    } catch {
      // Fallback cleanly to default state
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const navigate = (screen: ScreenId, options?: { ticker?: string }) => {
    setState((prev) => ({
      ...prev,
      currentScreen: screen,
      selectedTicker: options?.ticker ?? prev.selectedTicker,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const setActiveProfile = (profile: ProfileOption) => {
    setState((prev) => ({ ...prev, activeProfile: profile }));
  };

  const toggleBalanceVisible = () => {
    setState((prev) => ({ ...prev, balanceVisible: !prev.balanceVisible }));
  };

  const addTransaction = (tx: Omit<TransactionItem, 'id'>) => {
    setState((prev) => {
      const newTx: TransactionItem = { ...tx, id: `tx-${Date.now()}` };
      const delta = tx.type === 'income' ? tx.amount : -tx.amount;
      return {
        ...prev,
        familyBalance: Math.max(0, prev.familyBalance + delta),
        monthlyExpense: tx.type === 'expense' ? prev.monthlyExpense + tx.amount : prev.monthlyExpense,
        monthlyIncome: tx.type === 'income' ? prev.monthlyIncome + tx.amount : prev.monthlyIncome,
        transactions: [newTx, ...prev.transactions],
      };
    });
  };

  const contributeToGoal = (goalId: string, amount: number) => {
    setState((prev) => {
      const targetGoal = prev.goals.find((g) => g.id === goalId);
      const updatedGoals = prev.goals.map((g) =>
        g.id === goalId ? { ...g, saved: Math.min(g.target, g.saved + amount) } : g
      );
      const newTx: TransactionItem = {
        id: `tx-${Date.now()}`,
        title: `Góp ${targetGoal?.title ?? 'Mục tiêu tiết kiệm'}`,
        subtitle: 'Vừa xong • Minh Anh',
        amount,
        type: 'income',
        icon: 'savings',
      };
      return {
        ...prev,
        goals: updatedGoals,
        transactions: [newTx, ...prev.transactions],
      };
    });
  };

  const createGoal = (goal: Omit<SavingsGoal, 'id'>) => {
    setState((prev) => ({
      ...prev,
      goals: [{ ...goal, id: `goal-${Date.now()}` }, ...prev.goals],
    }));
  };

  const updateBudgetLimit = (categoryId: string, newLimit: number) => {
    setState((prev) => ({
      ...prev,
      budgetCategories: prev.budgetCategories.map((c) =>
        c.id === categoryId ? { ...c, limit: Math.max(500000, newLimit) } : c
      ),
    }));
  };

  const updateMemberAllowance = (memberId: string, newLimit: number) => {
    setState((prev) => ({
      ...prev,
      members: prev.members.map((m) =>
        m.id === memberId ? { ...m, allowanceLimit: newLimit } : m
      ),
    }));
  };

  const removeMember = (memberId: string) => {
    setState((prev) => ({
      ...prev,
      members: prev.members.filter((m) => m.id !== memberId),
    }));
  };

  const inviteMember = (name: string, role: 'Phụ huynh' | 'Con', age?: number) => {
    const parts = name.trim().split(/\s+/);
    const initials =
      parts.length >= 2
        ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
        : name.slice(0, 2).toUpperCase();
    const newMember: FamilyMember = {
      id: `member-${Date.now()}`,
      name: name.trim(),
      role,
      age,
      initials,
      monthlySpent: role === 'Phụ huynh' ? 0 : undefined,
      allowanceLimit: role === 'Con' ? 500000 : undefined,
      allowanceUsed: role === 'Con' ? 0 : undefined,
    };
    setState((prev) => ({
      ...prev,
      members: [...prev.members, newMember],
    }));
  };

  const syncHealthSteps = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    setState((prev) => {
      if (!prev.appleHealthConnected && !prev.googleFitConnected) {
        return prev;
      }
      const addedSteps = 350;
      const newSteps = Math.min(12500, prev.stepsToday + addedSteps);
      const gainedPoints = newSteps > prev.stepsToday ? 10 : 0;
      return {
        ...prev,
        stepsToday: newSteps,
        step2Points: prev.step2Points + gainedPoints,
        headerPoints: prev.headerPoints + gainedPoints,
        lastSyncTime: `${hh}:${mm} hôm nay`,
      };
    });
  };

  const claim5kChallenge = () => {
    setState((prev) => {
      if (prev.challenge5kClaimed) return prev;
      return {
        ...prev,
        challenge5kClaimed: true,
        step2Points: prev.step2Points + 100,
        headerPoints: prev.headerPoints + 100,
      };
    });
  };

  const join7dChallenge = () => {
    setState((prev) => ({ ...prev, challenge7dJoined: true }));
  };

  const redeemReward = (title: string, cost: number) => {
    if (state.step2Points < cost) {
      return {
        ok: false,
        message: `Bạn chưa đủ điểm để đổi "${title}". Hãy đi bộ thêm nhé!`,
      };
    }
    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2, '0')}/${String(
      today.getMonth() + 1
    ).padStart(2, '0')}/${today.getFullYear()}`;
    setState((prev) => ({
      ...prev,
      step2Points: prev.step2Points - cost,
      redemptionHistory: [
        {
          id: `red-${Date.now()}`,
          title,
          date: dateStr,
          status: 'Sẵn sàng sử dụng',
          points: cost,
        },
        ...prev.redemptionHistory,
      ],
    }));
    return {
      ok: true,
      message: `Đổi thành công "${title}"! Mã quà đã lưu vào lịch sử.`,
    };
  };

  const toggleAppleHealth = () => {
    setState((prev) => ({ ...prev, appleHealthConnected: !prev.appleHealthConnected }));
  };

  const toggleGoogleFit = () => {
    setState((prev) => ({ ...prev, googleFitConnected: !prev.googleFitConnected }));
  };

  const executeSimulatedOrder = (ticker: string, mode: 'buy' | 'sell', qty: number) => {
    const stock = state.stocks.find((s) => s.ticker === ticker);
    if (!stock || qty <= 0) {
      return { ok: false, message: 'Vui lòng nhập số lượng cổ phiếu hợp lệ.' };
    }
    const total = qty * stock.price;
    if (mode === 'buy' && state.virtualCash < total) {
      return { ok: false, message: 'Số dư tiền ảo khả dụng không đủ cho lệnh này.' };
    }
    if (mode === 'sell' && stock.shares < qty) {
      return { ok: false, message: `Bạn chỉ đang nắm giữ ${stock.shares.toLocaleString('vi-VN')} cổ phiếu ${ticker}.` };
    }

    setState((prev) => {
      const nextTrades = prev.simulatedTradesCount + 1;
      const updatedStocks = prev.stocks.map((s) => {
        if (s.ticker !== ticker) return s;
        if (mode === 'buy') {
          const totalCost = s.shares * s.costBasis + qty * s.price;
          const nextShares = s.shares + qty;
          return {
            ...s,
            shares: nextShares,
            costBasis: Math.round(totalCost / nextShares),
          };
        } else {
          return {
            ...s,
            shares: s.shares - qty,
          };
        }
      });
      return {
        ...prev,
        virtualCash: mode === 'buy' ? prev.virtualCash - total : prev.virtualCash + total,
        stocks: updatedStocks,
        simulatedTradesCount: nextTrades,
        learningXp: prev.learningXp + 50,
      };
    });

    return {
      ok: true,
      message: `Đã khớp lệnh mô phỏng ${mode === 'buy' ? 'Mua' : 'Bán'} ${qty.toLocaleString('vi-VN')} CP ${ticker} thành công!`,
    };
  };

  const completeLesson = () => {
    setState((prev) => ({
      ...prev,
      completedLessons: Math.min(5, prev.completedLessons + 1),
      learningXp: prev.learningXp + 100,
    }));
  };

  const markNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
  };

  return (
    <AppStateContext.Provider
      value={{
        ...state,
        navigate,
        activeNavTab: getTabForScreen(state.currentScreen),
        setActiveProfile,
        toggleBalanceVisible,
        addTransaction,
        contributeToGoal,
        createGoal,
        updateBudgetLimit,
        updateMemberAllowance,
        removeMember,
        inviteMember,
        syncHealthSteps,
        claim5kChallenge,
        join7dChallenge,
        redeemReward,
        toggleAppleHealth,
        toggleGoogleFit,
        executeSimulatedOrder,
        completeLesson,
        markNotificationsRead,
        resetDemoData,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export function useAppState(): AppContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}

export function formatVND(amount: number): string {
  return `${amount.toLocaleString('vi-VN')} VNĐ`;
}

export function formatShortD(amount: number): string {
  return `${amount.toLocaleString('vi-VN')} đ`;
}

export function formatMillion(amount: number): string {
  const tr = amount / 1000000;
  return `${tr.toLocaleString('vi-VN', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} tr`;
}
