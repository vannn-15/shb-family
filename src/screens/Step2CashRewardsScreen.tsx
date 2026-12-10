import React, { useState } from 'react';
import { ContextualHeader, MaterialIcon } from '../components/CommonUI';
import { useAppState } from '../context/AppStateContext';
import { REWARD_ITEMS } from '../data/initialData';

type RewardFilter = 'Tất cả' | 'Ưu đãi SHB' | 'Mua sắm' | 'Ăn uống' | 'Sức khỏe';

export const Step2CashRewardsScreen: React.FC = () => {
  const { navigate, step2Points, redeemReward } = useAppState();
  const [filter, setFilter] = useState<RewardFilter>('Tất cả');
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const visibleRewards =
    filter === 'Tất cả' ? REWARD_ITEMS : REWARD_ITEMS.filter((r) => r.category === filter);

  const handleRedeem = (title: string, cost: number) => {
    const result = redeemReward(title, cost);
    setFeedback(result);
  };

  return (
    <div className="flex flex-col flex-1">
      <ContextualHeader
        title="Đổi thưởng Step2Cash"
        backTo="step2cash"
        backLabel="Quay lại Step2Cash"
        rightSlot={
          <button
            type="button"
            onClick={() => navigate('rewards-center')}
            className="shrink-0 font-label text-label-md text-light-primary-container hover:underline"
          >
            Lịch sử
          </button>
        }
      />

      <main className="flex-1 px-4 md:px-6 pt-4 pb-6 flex flex-col gap-5">
        {/* Points Summary Banner */}
        <section
          aria-label="Tổng điểm Step2Point"
          className="bg-light-secondary text-light-on-secondary rounded-xl p-4 flex items-center justify-between gap-3 shadow-sm"
        >
          <div className="flex flex-col gap-1">
            <span className="font-body text-body-sm text-light-on-secondary/80">
              Step2Point hiện có
            </span>
            <div className="flex items-baseline gap-2">
              <p className="font-display text-display-lg-mobile text-light-on-secondary tabular-nums">
                {step2Points.toLocaleString('vi-VN')}
              </p>
              <span className="font-label text-label-md text-light-on-secondary/80">điểm</span>
            </div>
            <span className="font-body text-body-sm text-light-on-secondary/80 tabular-nums">
              Giá trị minh họa: ~{(step2Points * 2).toLocaleString('vi-VN')} VNĐ
            </span>
          </div>
          <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-tertiary-container text-light-on-tertiary-container shrink-0">
            <MaterialIcon name="stars" filled className="text-headline-md" />
          </span>
        </section>

        {/* Category Chips */}
        <section aria-label="Danh mục phần thưởng" className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {(['Tất cả', 'Ưu đãi SHB', 'Mua sắm', 'Ăn uống', 'Sức khỏe'] as RewardFilter[]).map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`shrink-0 px-3.5 py-2 rounded-full font-label text-label-md transition-colors ${
                  filter === cat
                    ? 'bg-light-primary-container text-light-on-primary-container'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-secondary hover:bg-light-surface-container-low'
                }`}
              >
                {cat}
              </button>
            )
          )}
        </section>

        {/* Reward Cards */}
        <section aria-label="Danh sách phần thưởng" className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {visibleRewards.map((item) => {
            const affordable = step2Points >= item.cost;
            const missing = item.cost - step2Points;
            const iconBg =
              item.tone === 'primary'
                ? 'bg-light-primary-container/10 text-light-primary-container'
                : item.tone === 'secondary'
                ? 'bg-light-secondary-container text-light-secondary'
                : 'bg-success-container text-on-success-container';

            return (
              <article
                key={item.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex items-center justify-between gap-3 shadow-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-md ${iconBg}`}
                  >
                    <MaterialIcon name={item.icon} className="text-headline-md" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-title text-title-md text-light-secondary truncate">
                      {item.title}
                    </h2>
                    <p
                      className={`font-body text-body-sm tabular-nums ${
                        affordable ? 'text-warning' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {item.cost.toLocaleString('vi-VN')} điểm
                      {!affordable && ` • Thiếu ${missing.toLocaleString('vi-VN')}`}
                      {affordable && item.subtitle ? ` • ${item.subtitle}` : ''}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRedeem(item.title, item.cost)}
                  className={`shrink-0 px-3.5 py-2 rounded-md font-label text-label-md transition-colors ${
                    affordable
                      ? 'bg-light-primary-container text-light-on-primary-container hover:bg-light-primary'
                      : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-dim'
                  }`}
                >
                  Đổi ngay
                </button>
              </article>
            );
          })}
        </section>

        {/* Feedback Toast / Banner */}
        {feedback && (
          <div
            role="status"
            className={`rounded-lg p-3.5 border flex items-center gap-2.5 ${
              feedback.ok
                ? 'bg-success-container text-on-success-container border-success'
                : 'bg-light-error-container text-light-on-error-container border-light-error'
            }`}
          >
            <MaterialIcon
              name={feedback.ok ? 'check_circle' : 'error'}
              className="text-title-md shrink-0"
            />
            <p className="font-body text-body-md">{feedback.message}</p>
          </div>
        )}

        <p className="font-body text-body-sm text-light-on-surface-variant text-center px-2">
          Giá trị quy đổi chỉ mang tính minh họa cho bản mẫu giao diện, không phải tỷ lệ quy đổi
          chính thức của SHB.
        </p>
      </main>
    </div>
  );
};
