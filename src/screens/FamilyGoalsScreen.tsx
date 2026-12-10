
import React, { useState } from 'react';
import { ContextualHeader, MaterialIcon, ModalDialog } from '../components/CommonUI';
import { formatVND, useAppState } from '../context/AppStateContext';

type GoalFilter = 'Tất cả' | 'Du lịch' | 'Giáo dục' | 'Quỹ dự phòng';

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const formatDate = (value: string) => {
  if (!value) return '';
  const [year, month, day] = value.split('-');
  return `${day}/${month}/${year}`;
};

export const FamilyGoalsScreen: React.FC = () => {
  const { goals, contributeToGoal, createGoal } = useAppState();

  const [filter, setFilter] = useState<GoalFilter>('Tất cả');
  const [contributedIds, setContributedIds] = useState<Record<string, boolean>>({});

  // Mức đóng góp mô phỏng theo từng hũ
  const [contributionById, setContributionById] = useState<Record<string, number>>({});
  const [contributionByTitle, setContributionByTitle] = useState<Record<string, number>>({});

  // Form tạo mục tiêu
  const [createOpen, setCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'Du lịch' | 'Giáo dục' | 'Quỹ dự phòng'>('Du lịch');
  const [newTarget, setNewTarget] = useState('15000000');
  const [newContribution, setNewContribution] = useState('500000');
  const [newStartDate, setNewStartDate] = useState(today());
  const [newEndDate, setNewEndDate] = useState('');
  const [dateError, setDateError] = useState('');

  // Form chỉnh sửa khoản đóng góp
  const [editOpen, setEditOpen] = useState(false);
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);
  const [editAmount, setEditAmount] = useState('');

  const visibleGoals =
    filter === 'Tất cả'
      ? goals
      : goals.filter((g) => g.category === filter);

  const getContribution = (goal: { id: string; title: string }) => {
    return (
      contributionById[goal.id] ??
      contributionByTitle[goal.title] ??
      500000
    );
  };

  // Đóng góp theo mức tiền riêng của từng hũ
  const handleContribute = (goalId: string) => {
    const goal = goals.find((g) => g.id === goalId);
    if (!goal) return;

    const amount = getContribution(goal);

    if (amount <= 0 || !Number.isFinite(amount)) {
      alert('Vui lòng chọn khoản đóng góp hợp lệ.');
      return;
    }

    if (goal.saved >= goal.target) {
      alert('Mục tiêu này đã hoàn thành!');
      return;
    }

    const actualAmount = Math.min(amount, goal.target - goal.saved);

    if (!window.confirm(`Xác nhận đóng góp ${formatVND(actualAmount)} vào "${goal.title}"?`)) {
      return;
    }

    contributeToGoal(goalId, actualAmount);

    setContributedIds((prev) => ({
      ...prev,
      [goalId]: true,
    }));
  };

  // Mở form chỉnh sửa
  const openEditModal = (goal: { id: string; title: string }) => {
    setSelectedGoalId(goal.id);
    setEditAmount(String(getContribution(goal)));
    setEditOpen(true);
  };

  // Lưu mức đóng góp mô phỏng
  const handleEditContribution = (e: React.FormEvent) => {
    e.preventDefault();

    const amount = Number(editAmount);

    if (!Number.isFinite(amount) || amount <= 0) {
      alert('Vui lòng nhập số tiền lớn hơn 0.');
      return;
    }

    if (!selectedGoalId) return;

    setContributionById((prev) => ({
      ...prev,
      [selectedGoalId]: amount,
    }));

    setContributedIds((prev) => ({
      ...prev,
      [selectedGoalId]: false,
    }));

    setEditOpen(false);
    setSelectedGoalId(null);
  };

  // Mở form tạo hũ
  const openCreateModal = () => {
    setNewTitle('');
    setNewCategory('Du lịch');
    setNewTarget('15000000');
    setNewContribution('500000');
    setNewStartDate(today());
    setNewEndDate('');
    setDateError('');
    setCreateOpen(true);
  };

  // Tạo mục tiêu
  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newTitle.trim()) {
      alert('Vui lòng nhập tên mục tiêu.');
      return;
    }

    const targetNum = Number(newTarget);
    const contributionNum = Number(newContribution);

    if (!Number.isFinite(targetNum) || targetNum <= 0) {
      alert('Số tiền mục tiêu phải lớn hơn 0.');
      return;
    }

    if (!Number.isFinite(contributionNum) || contributionNum <= 0) {
      alert('Khoản đóng góp phải lớn hơn 0.');
      return;
    }

    if (!newStartDate || !newEndDate) {
      setDateError('Vui lòng chọn ngày bắt đầu và ngày kết thúc.');
      return;
    }

    if (newEndDate <= newStartDate) {
      setDateError('Ngày kết thúc phải sau ngày bắt đầu.');
      return;
    }

    const title = newTitle.trim();

    createGoal({
      title,
      category: newCategory,
      subtitle: newCategory,
      deadline: `Hạn: ${formatDate(newEndDate)}`,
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

    // Gắn khoản đóng góp vào hũ mới bằng tên trong bản demo
    setContributionByTitle((prev) => ({
      ...prev,
      [title]: contributionNum,
    }));

    setCreateOpen(false);
    setNewTitle('');
  };

  return (
    <div className="flex flex-col flex-1">

      {/* HEADER */}
      <ContextualHeader
        title="Mục tiêu tiết kiệm"
        backTo="family-finance"
        backLabel="Quay lại Tài chính gia đình"
        rightSlot={
          <button
            type="button"
            onClick={openCreateModal}
            className="shrink-0 px-3 py-1.5 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md hover:bg-light-primary transition-colors"
          >
            Tạo mục tiêu
          </button>
        }
      />

      <main className="flex-1 px-4 md:px-6 pt-4 pb-6 flex flex-col gap-5">

        {/* FILTER */}
        <section
          aria-label="Nhóm mục tiêu"
          className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
        >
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

        {/* GOALS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {visibleGoals.map((goal) => {
            const pct = goal.target > 0
              ? Math.min(100, (goal.saved / goal.target) * 100)
              : 0;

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
            const contribution = getContribution(goal);
            const completed = goal.saved >= goal.target;

            return (
              <article
                key={goal.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex flex-col justify-between gap-3 shadow-sm"
              >

                {/* NAME AND DEADLINE */}
                <div className="flex items-center justify-between gap-2">

                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`inline-flex items-center justify-center w-10 h-10 rounded-md shrink-0 ${iconBoxClass}`}>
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

                  <span className={`shrink-0 px-2.5 py-1 rounded-full font-label text-label-md tabular-nums ${iconBoxClass}`}>
                    {pct.toLocaleString('vi-VN', { maximumFractionDigits: 1 })}%
                  </span>
                </div>

                {/* AMOUNT AND PROGRESS */}
                <div className="flex flex-col gap-2">

                  <div className="flex items-center justify-between gap-2">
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

                {/* CONTRIBUTION AND EDIT */}
                <div className="flex items-center gap-2">

                  <button
                    type="button"
                    disabled={completed}
                    onClick={() => handleContribute(goal.id)}
                    className={`flex-1 min-w-0 py-2.5 rounded-md font-label text-label-md transition-colors ${
                      completed
                        ? 'bg-success-container text-on-success-container opacity-70 cursor-not-allowed'
                        : contributed
                          ? 'bg-success-container text-on-success-container'
                          : 'bg-light-secondary-container text-light-on-secondary-container hover:bg-light-surface-container-high'
                    }`}
                  >
                    {completed
                      ? 'Đã hoàn thành mục tiêu'
                      : contributed
                        ? 'Đã đóng góp!'
                        : `Đóng góp ngay (+${formatVND(contribution)} đ)`}
                  </button>

                  <button
                    type="button"
                    onClick={() => openEditModal(goal)}
                    title="Chỉnh sửa khoản đóng góp"
                    aria-label={`Chỉnh sửa khoản đóng góp cho ${goal.title}`}
                    className="w-10 h-10 shrink-0 flex items-center justify-center rounded-md border border-light-outline-variant text-light-secondary hover:bg-light-surface-container-low transition-colors"
                  >
                    <MaterialIcon name="edit" className="text-title-md" />
                  </button>

                </div>
              </article>
            );
          })}

          {visibleGoals.length === 0 && (
            <div className="col-span-full py-10 text-center">
              <MaterialIcon name="savings" className="text-4xl text-light-outline" />
              <p className="mt-2 text-sm text-light-on-surface-variant">
                Chưa có mục tiêu tiết kiệm trong nhóm này.
              </p>
            </div>
          )}

        </div>
      </main>

      {/* CREATE GOAL MODAL */}
      <ModalDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Tạo mục tiêu tiết kiệm mới"
        icon="savings"
      >
        <form onSubmit={handleCreateGoal} className="flex flex-col gap-3">

          <div className="flex flex-col gap-1.5">
            <label className="font-label text-label-md text-light-secondary">
              Tên mục tiêu
            </label>

            <input
              type="text"
              required
              maxLength={60}
              placeholder="Ví dụ: Quỹ mua máy tính học tập"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full px-3 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">

            <div className="flex flex-col gap-1.5">
              <label className="font-label text-label-md text-light-secondary">
                Nhóm mục tiêu
              </label>

              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as 'Du lịch' | 'Giáo dục' | 'Quỹ dự phòng')}
                className="w-full px-3 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface"
              >
                <option value="Du lịch">Du lịch</option>
                <option value="Giáo dục">Giáo dục</option>
                <option value="Quỹ dự phòng">Quỹ dự phòng</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-label text-label-md text-light-secondary">
                Số tiền mục tiêu (VNĐ)
              </label>

              <input
                type="number"
                min="1000000"
                step="100000"
                required
                value={newTarget}
                onChange={(e) => setNewTarget(e.target.value)}
                className="w-full px-3 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface tabular-nums"
              />
            </div>
          </div>

          {/* CONTRIBUTION AMOUNT */}
          <div className="flex flex-col gap-1.5">
            <label className="font-label text-label-md text-light-secondary">
              Khoản đóng góp mỗi lần (VNĐ)
            </label>

            <input
              type="number"
              min="1000"
              step="1000"
              required
              value={newContribution}
              onChange={(e) => setNewContribution(e.target.value)}
              className="w-full px-3 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface tabular-nums"
            />

            <p className="text-xs text-light-on-surface-variant">
              Bạn có thể thiết lập mức đóng góp khác nhau cho từng hũ.
            </p>
          </div>

          {/* START DATE */}
          <div className="flex flex-col gap-1.5">
            <label className="font-label text-label-md text-light-secondary">
              Thời gian bắt đầu
            </label>

            <input
              type="date"
              required
              value={newStartDate}
              max={newEndDate || undefined}
              onChange={(e) => {
                setNewStartDate(e.target.value);
                setDateError('');
              }}
              className="w-full px-3 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface"
            />
          </div>

          {/* END DATE */}
          <div className="flex flex-col gap-1.5">
            <label className="font-label text-label-md text-light-secondary">
              Thời gian kết thúc
            </label>

            <input
              type="date"
              required
              min={newStartDate || undefined}
              value={newEndDate}
              onChange={(e) => {
                setNewEndDate(e.target.value);
                setDateError('');
              }}
              className="w-full px-3 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface"
            />
          </div>

          {dateError && (
            <p className="text-xs text-red-600">{dateError}</p>
          )}

          {/* BUTTONS */}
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

      {/* EDIT CONTRIBUTION MODAL */}
      <ModalDialog
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Chỉnh sửa khoản đóng góp"
        icon="edit"
      >
        <form onSubmit={handleEditContribution} className="flex flex-col gap-3">

          <div className="flex flex-col gap-1.5">
            <label className="font-label text-label-md text-light-secondary">
              Khoản đóng góp mới (VNĐ)
            </label>

            <input
              type="number"
              min="1000"
              step="1000"
              required
              value={editAmount}
              onChange={(e) => setEditAmount(e.target.value)}
              className="w-full px-3 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface tabular-nums"
            />

            <p className="text-xs text-light-on-surface-variant">
              Thay đổi chỉ áp dụng cho hũ tiết kiệm đang chọn.
            </p>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">

            <button
              type="button"
              onClick={() => setEditOpen(false)}
              className="px-4 py-2 rounded-md bg-light-surface-container-low text-light-secondary font-label text-label-md"
            >
              Hủy
            </button>

            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
            >
              Lưu thay đổi
            </button>
          </div>
        </form>
      </ModalDialog>

    </div>
  );
};
