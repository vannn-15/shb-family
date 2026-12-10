import React from 'react';
import { ContextualHeader, MaterialIcon } from '../components/CommonUI';
import { useAppState } from '../context/AppStateContext';

export const BadgesScreen: React.FC = () => {
  const { badges, headerPoints, learningXp } = useAppState();
  const unlocked = badges.filter((b) => b.unlocked);
  const locked = badges.filter((b) => !b.unlocked);

  return (
    <div className="flex flex-col flex-1">
      <ContextualHeader
        title="Bộ sưu tập huy hiệu"
        backTo="rewards-center"
        backLabel="Quay lại Trung tâm phần thưởng"
        rightSlot={
          <span className="shrink-0 px-2.5 py-1 rounded-full bg-light-secondary-container text-light-secondary font-label text-label-sm tabular-nums">
            {unlocked.length} / {badges.length} đạt được
          </span>
        }
      />

      <main className="flex-1 px-4 md:px-6 pt-4 pb-6 flex flex-col gap-5 max-w-3xl">
        {/* Point Types Separation Notice */}
        <section aria-label="Phân biệt loại điểm" className="grid grid-cols-2 gap-3">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 flex flex-col gap-1 shadow-sm">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Điểm Step2Point
            </span>
            <p className="font-title text-title-md text-warning tabular-nums">
              {headerPoints.toLocaleString('vi-VN')} điểm
            </p>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Dùng đổi voucher
            </span>
          </div>
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 flex flex-col gap-1 shadow-sm">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Điểm Học tập XP
            </span>
            <p className="font-title text-title-md text-light-secondary tabular-nums">
              {learningXp.toLocaleString('vi-VN')} XP
            </p>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Mở khóa huy hiệu
            </span>
          </div>
        </section>

        {/* Unlocked Badges */}
        <section aria-label="Huy hiệu đã đạt được" className="flex flex-col gap-2.5">
          <h2 className="font-headline text-headline-md text-light-secondary">
            Đã đạt được ({unlocked.length})
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {unlocked.map((badge) => {
              const iconCls =
                badge.tone === 'success'
                  ? 'bg-success-container text-on-success-container'
                  : badge.tone === 'tertiary'
                  ? 'bg-light-tertiary-container text-light-on-tertiary-container'
                  : badge.tone === 'secondary'
                  ? 'bg-light-secondary-container text-light-secondary'
                  : 'bg-light-primary-container/10 text-light-primary-container';
              return (
                <article
                  key={badge.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 flex items-center gap-3 shadow-sm"
                >
                  <span
                    className={`shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full ${iconCls}`}
                  >
                    <MaterialIcon name={badge.icon} filled className="text-headline-md" />
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-light-secondary">{badge.title}</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {badge.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Locked Badges */}
        <section aria-label="Huy hiệu chưa đạt được" className="flex flex-col gap-2.5">
          <h2 className="font-headline text-headline-md text-light-on-surface-variant">
            Chưa đạt được ({locked.length})
          </h2>

          {locked.map((badge) => (
            <article
              key={badge.id}
              className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-3.5 flex items-center gap-3"
            >
              <span className="shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-variant text-light-on-surface-variant">
                <MaterialIcon name="lock" className="text-headline-md" />
              </span>
              <div>
                <h3 className="font-title text-title-md text-light-on-surface">{badge.title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {badge.description}
                </p>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
};
