import React, { useState } from 'react';
import { ContextualHeader, MaterialIcon, ModalDialog } from '../components/CommonUI';
import { formatVND, useAppState } from '../context/AppStateContext';

type GoalFilter = 'Tất cả' | 'Du lịch' | 'Giáo dục' | 'Quỹ dự phòng';

export const FamilyGoalsScreen: React.FC = () => {
  const { goals, contributeToGoal, createGoal } = useAppState();
  const [filter, setFilter] = useState<GoalFilter>('Tất cả');
  const [contributedIds, setContributedIds] = useState<Record<string, boolean>>({});
  const [createOpen, setCreateOpen] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'Du lịch' | 'Giáo dục' | 'Quỹ dự phòng'>('Du lịch');
  const [newTarget, setNewTarget] = useState('15000000');

  const visibleGoals = filter === 'Tất cả' ? goals : goals.filter((g) => g.category === filter);

  const handleContribute = (goalId: string) => {
    contributeToGoal(goalId, 500000);
    setContributedIds((prev) => ({ ...prev, [goalId]: true }));
  };

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const targetNum = parseInt(newTarget, 10) || 10000000;
    createGoal({
      title: newTitle.trim(),
      category: newCategory,
      subtitle: newCategory,
      deadline: 'Hạn: 31/12/2027',
      saved: 0,
      target: targetNum,
      icon:
        newCategory === 'Du lịch'
          ? 'flight_takeoff'
          : newCategory === 'Giáo dục'
          ? 'school'
          : 'shield',
      tone:
        newCategory === 'Du lịch'
          ? 'success'
          : newCategory === 'Giáo dục'
          ? 'warning'
          : 'secondary',
    });
    setNewTitle('');
    setCreateOpen(false);
  };

  return (
    <div className="flex flex-col flex-1">
      <ContextualHeader
        title="Mục tiêu tiết kiệm"
        backTo="family-finance"
        backLabel="Quay lại Tài chính gia đình"
        rightSlot={
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="shrink-0 px-3 py-1.5 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md hover:bg-light-primary transition-colors"
          >
            Tạo mục tiêu
          </button>
        }
      />

      <main className="flex-1 px-4 md:px-6 pt-4 pb-6 flex flex-col gap-5">
        {/* Category Filter Chips */}
        <section aria-label="Nhóm mục tiêu" className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {(['Tất cả', 'Du lịch', 'Giáo dục', 'Quỹ dự phòng'] as GoalFilter[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full font-label text-label-md transition-colors ${
                filter === item
                  ? 'bg-light-secondary text-light-on-secondary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-secondary hover:bg-light-surface-container-low'
              }`}
            >
              {item}
            </button>
          ))}
        </section>

        {/* Goals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleGoals.map((goal) => {
            const pct = Math.min(100, (goal.saved / goal.target) * 100);
            const iconBoxClass =
              goal.tone === 'success'
                ? 'bg-success-container text-on-success-container'
                : goal.tone === 'warning'
                ? 'bg-light-tertiary-container text-light-on-tertiary-container'
                : 'bg-light-secondary-container text-light-secondary';
            const barClass =
              goal.tone === 'success'
                ? 'bg-success'
                : goal.tone === 'warning'
                ? 'bg-warning'
                : 'bg-light-secondary';
            const contributed = contributedIds[goal.id];

            return (
              <article
                key={goal.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex flex-col justify-between gap-3 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-md shrink-0 ${iconBoxClass}`}
                    >
                      <MaterialIcon name={goal.icon} className="text-title-md" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-title text-title-md text-light-secondary truncate">
                        {goal.title}
                      </h2>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {goal.deadline}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 px-2.5 py-1 rounded-full font-label text-label-md tabular-nums ${iconBoxClass}`}
                  >
                    {pct.toLocaleString('vi-VN', { maximumFractionDigits: 1 })}%
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-lg text-light-secondary tabular-nums">
                      {formatVND(goal.saved)}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      Mục tiêu {formatVND(goal.target)}
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-light-surface-container-low overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${barClass}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleContribute(goal.id)}
                  className={`w-full py-2.5 rounded-md font-label text-label-md transition-colors ${
                    contributed
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-light-secondary-container text-light-on-secondary-container hover:bg-light-surface-container-high'
                  }`}
                >
                  {contributed ? 'Đã đóng góp +500.000 đ!' : 'Đóng góp ngay (+500.000 đ)'}
                </button>
              </article>
            );
          })}
        </div>
      </main>

      {/* Create Goal Modal */}
      <ModalDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Tạo mục tiêu tiết kiệm mới"
        icon="savings"
      >
        <form onSubmit={handleCreateGoal} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="font-label text-label-md text-light-secondary">Tên mục tiêu</label>
            <input
              type="text"
              required
              placeholder="Ví dụ: Quỹ mua máy tính học tập"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full px-3 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-label-md text-light-secondary">Nhóm</label>
              <select
                value={newCategory}
                onChange={(e) =>
                  setNewCategory(e.target.value as 'Du lịch' | 'Giáo dục' | 'Quỹ dự phòng')
                }
                className="w-full px-3 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface"
              >
                <option value="Du lịch">Du lịch</option>
                <option value="Giáo dục">Giáo dục</option>
                <option value="Quỹ dự phòng">Quỹ dự phòng</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-label-md text-light-secondary">Số tiền (VNĐ)</label>
              <input
                type="number"
                min="1000000"
                step="1000000"
                value={newTarget}
                onChange={(e) => setNewTarget(e.target.value)}
                className="w-full px-3 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface tabular-nums"
              />
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="px-4 py-2 rounded-md bg-light-surface-container-low text-light-secondary font-label text-label-md"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
            >
              Tạo mục tiêu
            </button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
};
