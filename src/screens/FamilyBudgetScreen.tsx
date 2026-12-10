import React, { useState } from 'react';
import { ContextualHeader, MaterialIcon, ModalDialog } from '../components/CommonUI';
import { formatMillion, formatShortD, formatVND, useAppState } from '../context/AppStateContext';

export const FamilyBudgetScreen: React.FC = () => {
  const { budgetCategories, updateBudgetLimit } = useAppState();
  const [adjustOpen, setAdjustOpen] = useState(false);
  const [draftLimits, setDraftLimits] = useState<Record<string, string>>({});

  const totalLimit = budgetCategories.reduce((acc, c) => acc + c.limit, 0);
  const totalSpent = budgetCategories.reduce((acc, c) => acc + c.spent, 0);
  const totalRemaining = Math.max(0, totalLimit - totalSpent);
  const totalPct = totalLimit > 0 ? Math.min(100, (totalSpent / totalLimit) * 100) : 0;

  const nearLimitCat = budgetCategories.find((c) => c.spent / c.limit >= 0.85);

  const openAdjust = () => {
    const map: Record<string, string> = {};
    budgetCategories.forEach((c) => {
      map[c.id] = String(c.limit);
    });
    setDraftLimits(map);
    setAdjustOpen(true);
  };

  const saveAdjustments = (e: React.FormEvent) => {
    e.preventDefault();
    budgetCategories.forEach((c) => {
      const parsed = parseInt(draftLimits[c.id] || String(c.limit), 10);
      if (!isNaN(parsed) && parsed >= 500000) {
        updateBudgetLimit(c.id, parsed);
      }
    });
    setAdjustOpen(false);
  };

  return (
    <div className="flex flex-col flex-1">
      <ContextualHeader
        title="Ngân sách tháng 12"
        backTo="family-finance"
        backLabel="Quay lại Tài chính gia đình"
        rightSlot={
          <button
            type="button"
            onClick={openAdjust}
            className="shrink-0 px-3 py-1.5 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md hover:bg-light-primary transition-colors"
          >
            Điều chỉnh
          </button>
        }
      />

      <main className="flex-1 px-4 md:px-6 pt-4 pb-6 flex flex-col gap-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-5 flex flex-col gap-4">
            {/* Overall Monthly Budget Card */}
            <section
              aria-label="Tổng ngân sách tháng"
              className="bg-light-secondary text-light-on-secondary rounded-xl p-5 flex flex-col gap-3 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg text-light-on-secondary">
                  Ngân sách Gia đình Minh Anh
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-light-surface-container-lowest/15 font-label text-label-sm tabular-nums">
                  {totalPct.toLocaleString('vi-VN', { maximumFractionDigits: 1 })}%
                </span>
              </div>
              <p className="font-display text-display-lg-mobile text-light-on-secondary tabular-nums">
                {formatVND(totalLimit)}
              </p>
              <div className="w-full h-2.5 rounded-full bg-light-surface-container-lowest/20 overflow-hidden">
                <div
                  className="h-full rounded-full bg-light-tertiary-container transition-all duration-300"
                  style={{ width: `${totalPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="font-body text-body-sm text-light-on-secondary/80 tabular-nums">
                  Đã chi: {formatShortD(totalSpent)}
                </span>
                <span className="font-label text-label-md text-success-container tabular-nums">
                  Còn lại: {formatShortD(totalRemaining)}
                </span>
              </div>
            </section>

            {/* Near-Limit Alert */}
            {nearLimitCat && (
              <section
                aria-label="Cảnh báo ngân sách"
                className="rounded-lg p-3.5 bg-warning-container/70 border border-warning/30 flex items-center gap-3"
              >
                <MaterialIcon name="warning" className="text-warning text-headline-md shrink-0" />
                <div>
                  <p className="font-label text-label-md text-on-warning-container">
                    Danh mục {nearLimitCat.name} sắp chạm hạn mức
                  </p>
                  <p className="font-body text-body-sm text-on-warning-container tabular-nums">
                    Đã dùng {nearLimitCat.spent.toLocaleString('vi-VN')} /{' '}
                    {formatVND(nearLimitCat.limit)} (
                    {Math.round((nearLimitCat.spent / nearLimitCat.limit) * 100)}%)
                  </p>
                </div>
              </section>
            )}
          </div>

          {/* Category Limits */}
          <section aria-label="Hạn mức theo danh mục" className="md:col-span-7 flex flex-col gap-3">
            <h2 className="font-headline text-headline-md text-light-secondary">
              Hạn mức từng danh mục
            </h2>

            {budgetCategories.map((cat) => {
              const pct = Math.min(100, (cat.spent / cat.limit) * 100);
              const remaining = Math.max(0, cat.limit - cat.spent);
              const isWarn = pct >= 85;
              const badgeBg = isWarn
                ? 'bg-warning-container text-on-warning-container'
                : cat.tone === 'secondary'
                ? 'bg-light-secondary-container text-light-secondary'
                : 'bg-success-container text-on-success-container';
              const textColor = isWarn
                ? 'text-warning'
                : cat.tone === 'secondary'
                ? 'text-light-secondary'
                : 'text-success';
              const barColor = isWarn
                ? 'bg-warning'
                : cat.tone === 'secondary'
                ? 'bg-light-secondary'
                : 'bg-success';

              return (
                <article
                  key={cat.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-2.5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-md ${badgeBg}`}
                      >
                        <MaterialIcon name={cat.icon} className="text-title-md" />
                      </span>
                      <div>
                        <h3 className="font-title text-title-md text-light-secondary">
                          {cat.name}
                        </h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                          Còn lại {formatShortD(remaining)}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 font-label text-label-md tabular-nums ${textColor}`}
                    >
                      {(cat.spent / 1000000).toLocaleString('vi-VN', {
                        minimumFractionDigits: 1,
                        maximumFractionDigits: 1,
                      })}{' '}
                      / {formatMillion(cat.limit)}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-light-surface-container-low overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </article>
              );
            })}
          </section>
        </div>
      </main>

      {/* Adjust Limits Modal */}
      <ModalDialog
        open={adjustOpen}
        onClose={() => setAdjustOpen(false)}
        title="Điều chỉnh hạn mức tháng 12"
        icon="tune"
      >
        <form onSubmit={saveAdjustments} className="flex flex-col gap-3">
          {budgetCategories.map((cat) => (
            <div key={cat.id} className="flex flex-col gap-1">
              <label className="font-label text-label-md text-light-secondary">
                {cat.name} (VNĐ)
              </label>
              <input
                type="number"
                min="500000"
                step="500000"
                value={draftLimits[cat.id] ?? String(cat.limit)}
                onChange={(e) =>
                  setDraftLimits((prev) => ({ ...prev, [cat.id]: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface tabular-nums"
              />
            </div>
          ))}
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAdjustOpen(false)}
              className="px-4 py-2 rounded-md bg-light-surface-container-low text-light-secondary font-label text-label-md"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
            >
              Lưu hạn mức
            </button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
};
