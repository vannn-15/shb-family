import React, { useState } from 'react';
import { MaterialIcon, ModalDialog, SafeImage } from '../components/CommonUI';
import { formatShortD, formatVND, useAppState } from '../context/AppStateContext';
import { IMAGES } from '../data/initialData';
import { ProfileOption } from '../types';

export const HomeScreen: React.FC = () => {
  const {
    navigate,
    activeProfile,
    setActiveProfile,
    balanceVisible,
    toggleBalanceVisible,
    stepsToday,
    stepGoal,
    step2Points,
    headerPoints,
    monthlyExpense,
    monthlyIncome,
    budgetCategories,
    goals,
    transactions,
    stocks,
    virtualCash,
    notifications,
    markNotificationsRead,
    addTransaction,
  } = useAppState();

  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [actionModal, setActionModal] = useState<'transfer' | 'topup' | 'qr' | null>(null);
  const [actionAmount, setActionAmount] = useState('500000');
  const [actionRecipient, setActionRecipient] = useState('Hoàng Nam');
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const totalBudgetLimit = budgetCategories.reduce((acc, c) => acc + c.limit, 0);
  const totalBudgetSpent = budgetCategories.reduce((acc, c) => acc + c.spent, 0);
  const totalBudgetRemaining = Math.max(0, totalBudgetLimit - totalBudgetSpent);
  const budgetPct = Math.min(100, (totalBudgetSpent / totalBudgetLimit) * 100);

  const stepPct = Math.min(100, (stepsToday / stepGoal) * 100);
  const primaryGoal = goals[0];
  const primaryGoalPct = primaryGoal
    ? Math.min(100, (primaryGoal.saved / primaryGoal.target) * 100)
    : 0;

  const stockTotalValue = stocks.reduce((sum, s) => sum + s.shares * s.price, 0);
  const stockCostTotal = stocks.reduce((sum, s) => sum + s.shares * s.costBasis, 0);
  const totalVirtualAssets = virtualCash + stockTotalValue;
  const totalVirtualGainPct =
    stockCostTotal > 0 ? ((stockTotalValue - stockCostTotal) / 100000000) * 100 : 4.85;

  const remainingFamilyBudget = Math.max(0, monthlyIncome - monthlyExpense);

  const displayedHeroAmount =
    activeProfile === 'Gia đình Minh Anh'
      ? totalBudgetLimit
      : activeProfile === 'Hồ sơ Minh Anh'
      ? 14200000
      : 1000000;

  const handleQuickActionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = parseInt(actionAmount.replace(/\D/g, ''), 10) || 0;
    if (numeric <= 0) return;

    if (actionModal === 'transfer') {
      addTransaction({
        title: `Chuyển tiền tới ${actionRecipient}`,
        subtitle: 'Vừa xong • Chuyển khoản SHB',
        amount: numeric,
        type: 'expense',
        icon: 'swap_horiz',
      });
      setActionFeedback(`Đã chuyển thành công ${formatVND(numeric)} tới ${actionRecipient}.`);
    } else if (actionModal === 'topup') {
      addTransaction({
        title: 'Nạp tiền vào tài khoản gia đình',
        subtitle: 'Vừa xong • Nguồn SHB SAHA',
        amount: numeric,
        type: 'income',
        icon: 'add_card',
      });
      setActionFeedback(`Đã nạp thành công ${formatVND(numeric)} vào ngân sách gia đình.`);
    } else if (actionModal === 'qr') {
      addTransaction({
        title: 'Thanh toán VietQR SHB',
        subtitle: 'Vừa xong • Thanh toán QR',
        amount: numeric,
        type: 'expense',
        icon: 'qr_code_scanner',
      });
      setActionFeedback(`Thanh toán QR thành công ${formatVND(numeric)}.`);
    }
  };

  return (
    <div className="flex flex-col flex-1">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant px-4 md:px-6 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <SafeImage
            src={IMAGES.minhAnh}
            alt="Ảnh đại diện Minh Anh"
            fallbackText="MA"
            className="w-10 h-10 rounded-full object-cover border border-light-outline-variant shrink-0"
          />
          <div className="flex flex-col min-w-0">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Xin chào, Minh Anh!
            </span>
            <button
              type="button"
              onClick={() => setSwitcherOpen((v) => !v)}
              className="inline-flex items-center gap-1 text-left focus-visible:outline-none min-h-[28px]"
            >
              <span className="font-title text-title-md text-light-secondary truncate">
                {activeProfile}
              </span>
              <MaterialIcon name="expand_more" className="text-title-md text-light-secondary" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => navigate('rewards-center')}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container hover:opacity-90 transition-opacity"
          >
            <MaterialIcon name="stars" filled className="text-body-sm" />
            <span className="font-label text-label-md tabular-nums">
              {headerPoints.toLocaleString('vi-VN')}
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              setNotifOpen(true);
              markNotificationsRead();
            }}
            aria-label={`Thông báo (${unreadCount} chưa đọc)`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-secondary hover:bg-light-surface-container-low transition-colors"
          >
            <MaterialIcon name="notifications" className="text-title-md" />
            {unreadCount > 0 && (
              <span
                role="status"
                aria-label="Có thông báo mới"
                className="absolute top-2 right-2.5 inline-block w-2 h-2 rounded-full bg-light-primary-container"
              />
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 md:px-6 pt-4 pb-6 flex flex-col gap-5">
        {/* Family Profile Switcher Banner */}
        {switcherOpen && (
          <section
            aria-label="Chuyển đổi hồ sơ xem"
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3 flex flex-col gap-2 shadow-sm"
          >
            <span className="font-label text-label-md text-light-on-surface-variant">
              Chuyển đổi hồ sơ xem
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { label: 'Gia đình', value: 'Gia đình Minh Anh' },
                  { label: 'Cá nhân', value: 'Hồ sơ Minh Anh' },
                  { label: 'Bảo Ngọc', value: 'Bé Bảo Ngọc' },
                ] as { label: string; value: ProfileOption }[]
              ).map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    setActiveProfile(opt.value);
                    setSwitcherOpen(false);
                  }}
                  className={`px-2.5 py-2 rounded-md font-label text-label-md transition-colors ${
                    activeProfile === opt.value
                      ? 'bg-light-secondary text-light-on-secondary'
                      : 'bg-light-surface-container-low text-light-secondary hover:bg-light-secondary-container'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Top Responsive Split: Hero Budget Card + Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* Hero Balance & Monthly Budget Card */}
          <section
            aria-label="Tổng quan ngân sách gia đình"
            className="md:col-span-7 bg-light-secondary text-light-on-secondary rounded-xl p-5 flex flex-col justify-between gap-4 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center px-2 h-7 rounded-sm bg-light-primary-container text-light-on-primary-container font-headline text-label-md">
                  SHB
                </span>
                <span className="font-label text-label-lg text-light-on-secondary">
                  SHB FAMILY+ • 4 thành viên
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-light-surface-container-lowest/15 text-light-on-secondary font-label text-label-sm">
                SHB SAHA
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="flex flex-col gap-0.5">
                <span className="font-body text-body-sm text-light-on-secondary/80">
                  {activeProfile === 'Gia đình Minh Anh'
                    ? 'Ngân sách tháng 12'
                    : `Hạn mức ${activeProfile}`}
                </span>
                <p className="font-display text-display-lg-mobile text-light-on-secondary tabular-nums">
                  {balanceVisible ? formatVND(displayedHeroAmount) : '•••.•••.••• VNĐ'}
                </p>
              </div>
              <button
                type="button"
                onClick={toggleBalanceVisible}
                aria-label="Ẩn hoặc hiện số dư"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest/15 text-light-on-secondary hover:bg-light-surface-container-lowest/25 transition-colors"
              >
                <MaterialIcon
                  name={balanceVisible ? 'visibility' : 'visibility_off'}
                  className="text-title-md"
                />
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="w-full h-2 rounded-full bg-light-surface-container-lowest/20 overflow-hidden">
                <div
                  className="h-full rounded-full bg-light-tertiary-container transition-all duration-300"
                  style={{ width: `${budgetPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-body-sm text-light-on-secondary/85 tabular-nums">
                  Đã chi: {formatShortD(totalBudgetSpent)}
                </span>
                <span className="font-label text-label-md text-success-container tabular-nums">
                  Còn lại: {formatShortD(totalBudgetRemaining)}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-light-on-secondary/15">
              <button
                type="button"
                onClick={() => navigate('family-budget')}
                className="inline-flex items-center gap-1 font-label text-label-md text-light-on-secondary hover:underline"
              >
                <span>Quản lý ngân sách</span>
                <MaterialIcon name="arrow_forward" className="text-body-md" />
              </button>
              <button
                type="button"
                onClick={() => navigate('family-goals')}
                className="inline-flex items-center gap-1 font-label text-label-md text-light-on-secondary hover:underline"
              >
                <span>Mục tiêu tiết kiệm</span>
              </button>
            </div>
          </section>

          {/* Quick Actions + Family Rewards */}
          <div className="md:col-span-5 flex flex-col justify-between gap-3">
            <section aria-label="Thao tác nhanh" className="grid grid-cols-4 md:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setActionFeedback(null);
                  setActionAmount('500000');
                  setActionModal('transfer');
                }}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3 flex flex-col items-center justify-center gap-2 hover:bg-light-surface-container-low transition-colors"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary-container/10 text-light-primary-container">
                  <MaterialIcon name="swap_horiz" className="text-title-md" />
                </span>
                <span className="font-label text-label-md text-light-on-surface text-center whitespace-nowrap">
                  Chuyển tiền
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActionFeedback(null);
                  setActionAmount('2000000');
                  setActionModal('topup');
                }}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3 flex flex-col items-center justify-center gap-2 hover:bg-light-surface-container-low transition-colors"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-secondary-container text-light-secondary">
                  <MaterialIcon name="add_card" className="text-title-md" />
                </span>
                <span className="font-label text-label-md text-light-on-surface text-center whitespace-nowrap">
                  Nạp tiền
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('family-goals')}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3 flex flex-col items-center justify-center gap-2 hover:bg-light-surface-container-low transition-colors"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-success-container text-on-success-container">
                  <MaterialIcon name="savings" className="text-title-md" />
                </span>
                <span className="font-label text-label-md text-light-on-surface text-center whitespace-nowrap">
                  Tiết kiệm
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActionFeedback(null);
                  setActionAmount('250000');
                  setActionModal('qr');
                }}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3 flex flex-col items-center justify-center gap-2 hover:bg-light-surface-container-low transition-colors"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-tertiary-container text-light-on-tertiary-container">
                  <MaterialIcon name="qr_code_scanner" className="text-title-md" />
                </span>
                <span className="font-label text-label-md text-light-on-surface text-center whitespace-nowrap">
                  Thanh toán
                </span>
              </button>
            </section>

            {/* Family Rewards Banner */}
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex items-center justify-between gap-3 shadow-sm">
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-tertiary-container text-light-on-tertiary-container shrink-0">
                  <MaterialIcon name="redeem" filled className="text-headline-md" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-title text-title-md text-light-secondary">Family Rewards</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums truncate">
                    {step2Points.toLocaleString('vi-VN')} điểm • Voucher 50K
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('rewards-center')}
                className="shrink-0 px-3.5 py-2 rounded-md bg-light-secondary text-light-on-secondary font-label text-label-md hover:opacity-90 transition-opacity"
              >
                Đổi quà
              </button>
            </article>
          </div>
        </div>

        {/* Highlighted Ecosystem Cards */}
        <section aria-label="Hệ sinh thái SHB Family" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-light-secondary">
              Hoạt động hôm nay
            </h2>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Cập nhật 07:45
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch">
            {/* Step2Cash Card */}
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col justify-between gap-3 shadow-sm">
              <header className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-tertiary-container text-light-on-tertiary-container">
                    <MaterialIcon name="directions_walk" className="text-headline-md" />
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-light-secondary">Step2Cash</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Đi bộ khỏe – Tích điểm hay
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-md tabular-nums">
                  +125 điểm
                </span>
              </header>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface tabular-nums">
                    {stepsToday.toLocaleString('vi-VN')} / {stepGoal.toLocaleString('vi-VN')} bước
                  </span>
                  <span className="font-label text-label-md text-light-secondary tabular-nums">
                    {stepPct.toLocaleString('vi-VN', { maximumFractionDigits: 1 })}%
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-light-surface-container-low overflow-hidden">
                  <div
                    className="h-full rounded-full bg-warning transition-all duration-300"
                    style={{ width: `${stepPct}%` }}
                  />
                </div>
              </div>

              <footer className="flex items-center justify-between pt-1">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Chuỗi 5 ngày liên tiếp
                </span>
                <button
                  type="button"
                  onClick={() => navigate('step2cash')}
                  className="px-4 py-2 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md hover:bg-light-primary transition-colors"
                >
                  Khám phá
                </button>
              </footer>
            </article>

            {/* 2-Column Compact Grid: InvestPlay & Family Finance */}
            <div className="grid grid-cols-2 gap-3 items-stretch">
              {/* InvestPlay Card */}
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 flex flex-col justify-between gap-3 shadow-sm">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-light-secondary-container text-light-secondary">
                      <MaterialIcon name="candlestick_chart" className="text-title-md" />
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                      TIỀN ẢO
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-light-secondary">InvestPlay</h3>
                  <p className="font-label text-label-lg text-light-on-surface tabular-nums">
                    {formatShortD(totalVirtualAssets)}
                  </p>
                  <span className="font-body text-body-sm text-success tabular-nums">
                    +{totalVirtualGainPct.toLocaleString('vi-VN', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                    % mô phỏng
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('investplay')}
                  className="w-full text-center px-3 py-2 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-md hover:bg-light-surface-container-high transition-colors"
                >
                  Trải nghiệm
                </button>
              </article>

              {/* Family Finance Card */}
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 flex flex-col justify-between gap-3 shadow-sm">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-success-container text-on-success-container">
                      <MaterialIcon name="family_restroom" className="text-title-md" />
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm">
                      Tháng 12
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-light-secondary">Chi tiêu tháng</h3>
                  <p className="font-label text-label-lg text-light-on-surface tabular-nums">
                    {formatShortD(monthlyExpense)}
                  </p>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    Còn {formatShortD(remainingFamilyBudget)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('family-finance')}
                  className="w-full text-center px-3 py-2 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-md hover:bg-light-surface-container-high transition-colors"
                >
                  Quản lý
                </button>
              </article>
            </div>
          </div>
        </section>

        {/* Bottom Responsive Row: Family Savings Goal & Recent Transactions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          {/* Family Savings Goal */}
          {primaryGoal && (
            <section aria-label="Mục tiêu tiết kiệm" className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-light-secondary">
                  Mục tiêu gia đình
                </h2>
                <button
                  type="button"
                  onClick={() => navigate('family-goals')}
                  className="font-label text-label-md text-light-primary-container hover:underline"
                >
                  Tất cả
                </button>
              </div>
              <article
                onClick={() => navigate('family-goals')}
                className="cursor-pointer bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3 shadow-sm hover:border-light-secondary/40 transition-colors"
              >
                <header className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-title text-title-md text-light-secondary">
                      {primaryGoal.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {primaryGoal.subtitle}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md tabular-nums">
                    {primaryGoalPct.toLocaleString('vi-VN', { maximumFractionDigits: 1 })}%
                  </span>
                </header>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-body text-body-md text-light-on-surface tabular-nums">
                      {formatVND(primaryGoal.saved)}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      Mục tiêu {formatVND(primaryGoal.target)}
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-light-surface-container-low overflow-hidden">
                    <div
                      className="h-full rounded-full bg-success transition-all duration-300"
                      style={{ width: `${primaryGoalPct}%` }}
                    />
                  </div>
                </div>
              </article>
            </section>
          )}

          {/* Recent Transactions */}
          <section aria-label="Giao dịch gần đây" className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-light-secondary">
                Giao dịch gần đây
              </h2>
              <button
                type="button"
                onClick={() => navigate('family-finance')}
                className="font-label text-label-md text-light-primary-container hover:underline"
              >
                Xem thêm
              </button>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg divide-y divide-light-outline-variant shadow-sm">
              {transactions.slice(0, 2).map((tx) => (
                <div key={tx.id} className="p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-full shrink-0 ${
                        tx.type === 'income'
                          ? 'bg-success-container text-on-success-container'
                          : 'bg-light-surface-container-low text-light-secondary'
                      }`}
                    >
                      <MaterialIcon name={tx.icon} className="text-title-md" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-label text-label-lg text-light-on-surface truncate">
                        {tx.title}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                        {tx.subtitle}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 font-label text-label-lg tabular-nums ${
                      tx.type === 'income' ? 'text-success' : 'text-light-error'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : '-'}
                    {formatShortD(tx.amount)}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Notifications Modal */}
      <ModalDialog
        open={notifOpen}
        onClose={() => setNotifOpen(false)}
        title="Thông báo SHB Family"
        icon="notifications"
      >
        <div className="flex flex-col divide-y divide-light-outline-variant">
          {notifications.map((n) => (
            <div key={n.id} className="py-3 flex items-start gap-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-secondary-container text-light-secondary shrink-0">
                <MaterialIcon name={n.icon} className="text-title-md" />
              </span>
              <div className="flex flex-col gap-0.5">
                <p className="font-label text-label-lg text-light-secondary">{n.title}</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">{n.body}</p>
                <span className="font-body text-body-sm text-light-outline">{n.time}</span>
              </div>
            </div>
          ))}
        </div>
      </ModalDialog>

      {/* Quick Action Modal (Transfer / Top-up / QR) */}
      <ModalDialog
        open={actionModal !== null}
        onClose={() => setActionModal(null)}
        title={
          actionModal === 'transfer'
            ? 'Chuyển tiền thành viên'
            : actionModal === 'topup'
            ? 'Nạp tiền quỹ gia đình'
            : 'Thanh toán VietQR'
        }
        icon={
          actionModal === 'transfer'
            ? 'swap_horiz'
            : actionModal === 'topup'
            ? 'add_card'
            : 'qr_code_scanner'
        }
      >
        <form onSubmit={handleQuickActionSubmit} className="flex flex-col gap-3">
          {actionModal === 'transfer' && (
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-label-md text-light-secondary">
                Người nhận trong gia đình
              </label>
              <select
                value={actionRecipient}
                onChange={(e) => setActionRecipient(e.target.value)}
                className="w-full px-3 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface"
              >
                <option value="Hoàng Nam">Hoàng Nam (Phụ huynh)</option>
                <option value="Bảo Ngọc">Bảo Ngọc (Con - Tiêu vặt)</option>
                <option value="Gia Huy">Gia Huy (Con - Tiêu vặt)</option>
              </select>
            </div>
          )}

          {actionModal === 'qr' && (
            <div className="p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-3">
              <div>
                <p className="font-label text-label-md text-light-secondary">
                  Quét mã VietQR SHB
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Đơn vị chấp nhận: Siêu thị WinMart
                </p>
              </div>
              <MaterialIcon name="qr_code_2" className="text-4xl text-light-secondary" />
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="font-label text-label-md text-light-secondary">Số tiền (VNĐ)</label>
            <input
              type="number"
              min="10000"
              step="50000"
              value={actionAmount}
              onChange={(e) => setActionAmount(e.target.value)}
              className="w-full px-3 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface tabular-nums"
            />
          </div>

          {actionFeedback && (
            <div className="p-3 rounded-md bg-success-container text-on-success-container flex items-center gap-2 font-body text-body-sm">
              <MaterialIcon name="check_circle" className="text-title-md shrink-0" />
              <span>{actionFeedback}</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setActionModal(null)}
              className="px-4 py-2 rounded-md bg-light-surface-container-low text-light-secondary font-label text-label-md"
            >
              Đóng
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md hover:bg-light-primary transition-colors"
            >
              Xác nhận
            </button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
};
