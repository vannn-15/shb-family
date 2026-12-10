import React, { useState } from 'react';
import { MaterialIcon, ModalDialog, SafeImage } from '../components/CommonUI';
import { formatMillion, formatShortD, formatVND, useAppState } from '../context/AppStateContext';

export const FamilyFinanceScreen: React.FC = () => {
  const {
    navigate,
    members,
    familyBalance,
    monthlyIncome,
    monthlyExpense,
    goals,
    transactions,
    inviteMember,
  } = useAppState();

  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteName, setInviteName] = useState('');
  const [inviteRole, setInviteRole] = useState<'Phụ huynh' | 'Con'>('Con');
  const [inviteAge, setInviteAge] = useState('12');
  const [showAllTx, setShowAllTx] = useState(false);

  const remainingBudget = Math.max(0, monthlyIncome - monthlyExpense);
  const primaryGoal = goals[0];
  const goalPct = primaryGoal ? Math.min(100, (primaryGoal.saved / primaryGoal.target) * 100) : 0;

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim()) return;
    inviteMember(
      inviteName,
      inviteRole,
      inviteRole === 'Con' ? parseInt(inviteAge || '10', 10) : undefined
    );
    setInviteName('');
    setInviteOpen(false);
  };

  return (
    <div className="flex flex-col flex-1">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant px-4 md:px-6 py-3 flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Tài chính gia đình
          </span>
          <h1 className="font-headline text-headline-md text-light-secondary">Gia đình Minh Anh</h1>
        </div>
        <button
          type="button"
          onClick={() => setInviteOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-light-secondary-container text-light-on-secondary-container hover:bg-light-surface-container-high transition-colors"
        >
          <MaterialIcon name="person_add" className="text-title-md" />
          <span className="font-label text-label-md">Mời</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 md:px-6 pt-4 pb-6 flex flex-col gap-5">
        {/* Family Members Strip */}
        <section
          aria-label="Thành viên gia đình"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 flex items-center justify-between gap-2 shadow-sm"
        >
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
            {members.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => navigate('family-members')}
                className="flex flex-col items-center gap-1 shrink-0"
              >
                {m.avatarUrl ? (
                  <SafeImage
                    src={m.avatarUrl}
                    alt={m.name}
                    fallbackText={m.initials ?? m.name.slice(0, 2).toUpperCase()}
                    className={`w-10 h-10 rounded-full object-cover ${
                      idx === 0
                        ? 'border-2 border-light-primary-container'
                        : 'border border-light-outline-variant'
                    }`}
                  />
                ) : (
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-secondary-container text-light-secondary font-label text-label-md">
                    {m.initials ?? m.name.slice(0, 2).toUpperCase()}
                  </span>
                )}
                <span
                  className={`font-label text-label-sm ${
                    idx === 0 ? 'text-light-on-surface' : 'text-light-on-surface-variant'
                  }`}
                >
                  {m.name}
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => navigate('family-members')}
            className="shrink-0 text-light-primary-container font-label text-label-md hover:underline px-2 py-1"
          >
            Tiêu vặt
          </button>
        </section>

        {/* Responsive Grid: Balance & Actions + Spending Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-5 flex flex-col gap-4">
            {/* Family Balance & Cashflow Summary */}
            <section
              aria-label="Tổng quan thu chi tháng"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Tổng số dư gia đình (Tiền thật)
                  </span>
                  <p className="font-headline text-headline-lg-mobile text-light-secondary tabular-nums">
                    {formatVND(familyBalance)}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-light-surface-container-low text-light-secondary font-label text-label-md shrink-0">
                  Tháng 12
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-light-outline-variant">
                <div className="flex flex-col gap-0.5">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Thu nhập
                  </span>
                  <span className="font-label text-label-lg text-success tabular-nums">
                    {formatMillion(monthlyIncome)}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Đã chi
                  </span>
                  <span className="font-label text-label-lg text-light-error tabular-nums">
                    {formatMillion(monthlyExpense)}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Ngân sách còn
                  </span>
                  <span className="font-label text-label-lg text-light-secondary tabular-nums">
                    {formatMillion(remainingBudget)}
                  </span>
                </div>
              </div>
            </section>

            {/* Action Buttons */}
            <section className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => navigate('family-goals')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-md bg-light-primary-container text-light-on-primary-container hover:bg-light-primary transition-colors"
              >
                <MaterialIcon name="add_circle" className="text-title-md" />
                <span className="font-label text-label-md">Tạo mục tiêu</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('family-budget')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-md bg-light-secondary-container text-light-on-secondary-container hover:bg-light-surface-container-high transition-colors"
              >
                <MaterialIcon name="tune" className="text-title-md" />
                <span className="font-label text-label-md">Đặt ngân sách</span>
              </button>
            </section>

            {/* Shared Savings Goal */}
            {primaryGoal && (
              <section aria-label="Mục tiêu tiết kiệm chung" className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="font-headline text-headline-md text-light-secondary">
                    Mục tiêu tiết kiệm chung
                  </h2>
                  <button
                    type="button"
                    onClick={() => navigate('family-goals')}
                    className="font-label text-label-md text-light-primary-container hover:underline"
                  >
                    Chi tiết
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
                        Mục tiêu: {formatVND(primaryGoal.target)}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md tabular-nums">
                      {goalPct.toLocaleString('vi-VN', { maximumFractionDigits: 1 })}%
                    </span>
                  </header>
                  <div className="flex flex-col gap-1.5">
                    <span className="font-body text-body-md text-light-on-surface tabular-nums">
                      Đã tiết kiệm: {formatVND(primaryGoal.saved)}
                    </span>
                    <div className="w-full h-2.5 rounded-full bg-light-surface-container-low overflow-hidden">
                      <div
                        className="h-full rounded-full bg-success transition-all duration-300"
                        style={{ width: `${goalPct}%` }}
                      />
                    </div>
                  </div>
                </article>
              </section>
            )}
          </div>

          <div className="md:col-span-7 flex flex-col gap-5">
            {/* Spending Breakdown Chart */}
            <section
              aria-label="Phân bổ chi tiêu"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-light-secondary">
                  Phân bổ chi tiêu
                </h2>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  {formatVND(monthlyExpense)}
                </span>
              </div>

              {/* Stacked Horizontal Bar */}
              <div className="w-full h-3.5 rounded-full overflow-hidden flex gap-0.5 bg-light-surface-container-low">
                <div className="bg-light-primary-container h-full" style={{ width: '34%' }} title="Ăn uống" />
                <div className="bg-light-secondary h-full" style={{ width: '24%' }} title="Giáo dục" />
                <div className="bg-warning h-full" style={{ width: '15%' }} title="Đi lại" />
                <div className="bg-success h-full" style={{ width: '12%' }} title="Y tế" />
                <div className="bg-light-outline h-full" style={{ width: '15%' }} title="Giải trí & Khác" />
              </div>

              {/* 6 Categories */}
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { label: 'Ăn uống', value: '9,7 tr', dotClass: 'bg-light-primary-container' },
                  { label: 'Giáo dục', value: '6,9 tr', dotClass: 'bg-light-secondary' },
                  { label: 'Đi lại', value: '4,3 tr', dotClass: 'bg-warning' },
                  { label: 'Y tế', value: '3,4 tr', dotClass: 'bg-success' },
                  { label: 'Giải trí', value: '2,5 tr', dotClass: 'bg-light-outline' },
                  { label: 'Chi khác', value: '1,8 tr', dotClass: 'bg-light-outline-variant' },
                ].map((cat) => (
                  <div
                    key={cat.label}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-sm bg-light-surface-container-low"
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${cat.dotClass}`} />
                      <span className="font-body text-body-sm text-light-on-surface">
                        {cat.label}
                      </span>
                    </div>
                    <span className="font-label text-label-md text-light-on-surface tabular-nums">
                      {cat.value}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Recent Family Transactions */}
            <section aria-label="Lịch sử chi tiêu gần đây" className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-light-secondary">
                  Lịch sử chi tiêu
                </h2>
                <button
                  type="button"
                  onClick={() => setShowAllTx((v) => !v)}
                  className="font-label text-label-md text-light-primary-container hover:underline"
                >
                  {showAllTx ? 'Thu gọn' : 'Xem tất cả'}
                </button>
              </div>
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg divide-y divide-light-outline-variant shadow-sm">
                {(showAllTx ? transactions : transactions.slice(0, 3)).map((tx) => (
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
        </div>
      </main>

      {/* Invite Member Modal */}
      <ModalDialog
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Mời thành viên gia đình"
        icon="person_add"
      >
        <form onSubmit={handleInviteSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="font-label text-label-md text-light-secondary">
              Tên thành viên
            </label>
            <input
              type="text"
              required
              placeholder="Ví dụ: Khánh Linh"
              value={inviteName}
              onChange={(e) => setInviteName(e.target.value)}
              className="w-full px-3 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-label-md text-light-secondary">Vai trò</label>
              <select
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value as 'Phụ huynh' | 'Con')}
                className="w-full px-3 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface"
              >
                <option value="Con">Con (Tiêu vặt)</option>
                <option value="Phụ huynh">Phụ huynh</option>
              </select>
            </div>
            {inviteRole === 'Con' && (
              <div className="flex flex-col gap-1.5">
                <label className="font-label text-label-md text-light-secondary">Tuổi</label>
                <input
                  type="number"
                  min="5"
                  max="22"
                  value={inviteAge}
                  onChange={(e) => setInviteAge(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface tabular-nums"
                />
              </div>
            )}
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setInviteOpen(false)}
              className="px-4 py-2 rounded-md bg-light-surface-container-low text-light-secondary font-label text-label-md"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md hover:bg-light-primary"
            >
              Gửi lời mời
            </button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
};
