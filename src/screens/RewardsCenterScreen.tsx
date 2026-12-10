import React, { useState } from 'react';
import { ContextualHeader, MaterialIcon, SafeImage } from '../components/CommonUI';
import { useAppState } from '../context/AppStateContext';
import { IMAGES } from '../data/initialData';

export const RewardsCenterScreen: React.FC = () => {
  const { navigate, step2Points, badges, redemptionHistory } = useAppState();
  const [period, setPeriod] = useState<'week' | 'month'>('week');

  const unlockedBadges = badges.filter((b) => b.unlocked);

  const leaderboard = [
    {
      name: 'Minh Anh',
      avatar: IMAGES.minhAnh,
      note: 'Tuyệt vời! Duy trì 5 ngày',
      noteColor: 'text-success',
      weekPts: '1.850 điểm',
      monthPts: '7.420 điểm',
    },
    {
      name: 'Hoàng Nam',
      avatar: IMAGES.hoangNam,
      note: 'Đang tăng tốc rất tốt',
      noteColor: 'text-light-on-surface-variant',
      weekPts: '1.620 điểm',
      monthPts: '6.890 điểm',
    },
    {
      name: 'Bảo Ngọc',
      avatar: IMAGES.baoNgoc,
      note: 'Hoàn thành 2 bài học đầu tư',
      noteColor: 'text-light-on-surface-variant',
      weekPts: '1.340 điểm',
      monthPts: '5.120 điểm',
    },
  ];

  return (
    <div className="flex flex-col flex-1">
      <ContextualHeader
        title="Trung tâm Phần thưởng"
        backTo="home"
        backLabel="Quay lại Trang chủ"
        rightSlot={
          <button
            type="button"
            onClick={() => navigate('step2cash-rewards')}
            className="shrink-0 px-3 py-1.5 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md hover:bg-light-primary transition-colors"
          >
            Đổi quà
          </button>
        }
      />

      <main className="flex-1 px-4 md:px-6 pt-4 pb-6 flex flex-col gap-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-6 flex flex-col gap-5">
            {/* Total Points & Level Card */}
            <section
              aria-label="Tổng điểm và cấp độ"
              className="bg-light-secondary text-light-on-secondary rounded-xl p-5 flex items-center justify-between gap-3 shadow-sm"
            >
              <div className="flex flex-col gap-1">
                <span className="px-2.5 py-0.5 self-start rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
                  Cấp 4 • Gia đình Năng động
                </span>
                <p className="font-display text-display-lg-mobile text-light-on-secondary tabular-nums">
                  {step2Points.toLocaleString('vi-VN')} điểm
                </p>
                <span className="font-body text-body-sm text-light-on-secondary/80">
                  Đã hoàn thành 14 thử thách
                </span>
              </div>
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container-lowest/15 text-light-tertiary-container shrink-0">
                <MaterialIcon name="emoji_events" filled className="text-headline-lg-mobile" />
              </span>
            </section>

            {/* Badges Collection */}
            <section aria-label="Bộ sưu tập huy hiệu" className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-light-secondary">
                  Bộ sưu tập huy hiệu
                </h2>
                <button
                  type="button"
                  onClick={() => navigate('badges')}
                  className="font-label text-label-md text-light-primary-container hover:underline tabular-nums"
                >
                  {unlockedBadges.length} / {badges.length} đã mở
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {unlockedBadges.map((b) => {
                  const circleCls =
                    b.tone === 'tertiary'
                      ? 'bg-light-tertiary-container text-light-on-tertiary-container'
                      : b.tone === 'success'
                      ? 'bg-success-container text-on-success-container'
                      : b.tone === 'secondary'
                      ? 'bg-light-secondary-container text-light-secondary'
                      : 'bg-light-primary-container/10 text-light-primary-container';
                  return (
                    <article
                      key={b.id}
                      onClick={() => navigate('badges')}
                      className="cursor-pointer bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3 flex items-center gap-2.5 shadow-sm hover:border-light-secondary/40 transition-colors"
                    >
                      <span
                        className={`shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full ${circleCls}`}
                      >
                        <MaterialIcon name={b.icon} filled className="text-title-md" />
                      </span>
                      <span className="font-label text-label-md text-light-secondary">
                        {b.title}
                      </span>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>

          <div className="md:col-span-6 flex flex-col gap-5">
            {/* Positive Family Leaderboard */}
            <section
              aria-label="Bảng xếp hạng gia đình"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex flex-col gap-3 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-headline text-headline-md text-light-secondary">
                    Cùng nhau năng động
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Mỗi thành viên đều đóng góp vào quỹ chung
                  </p>
                </div>
                <div className="inline-flex p-1 rounded-md bg-light-surface-container-low gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPeriod('week')}
                    className={`px-2.5 py-1 rounded-sm font-label text-label-sm transition-colors ${
                      period === 'week'
                        ? 'bg-light-surface-container-lowest text-light-secondary shadow-sm'
                        : 'text-light-on-surface-variant'
                    }`}
                  >
                    Tuần
                  </button>
                  <button
                    type="button"
                    onClick={() => setPeriod('month')}
                    className={`px-2.5 py-1 rounded-sm font-label text-label-sm transition-colors ${
                      period === 'month'
                        ? 'bg-light-surface-container-lowest text-light-secondary shadow-sm'
                        : 'text-light-on-surface-variant'
                    }`}
                  >
                    Tháng
                  </button>
                </div>
              </div>

              <div className="flex flex-col divide-y divide-light-outline-variant">
                {leaderboard.map((row) => (
                  <div key={row.name} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <SafeImage
                        src={row.avatar}
                        alt={row.name}
                        fallbackText={row.name.slice(0, 2).toUpperCase()}
                        className="w-9 h-9 rounded-full object-cover shrink-0"
                      />
                      <div>
                        <p className="font-label text-label-lg text-light-secondary">{row.name}</p>
                        <p className={`font-body text-body-sm ${row.noteColor}`}>{row.note}</p>
                      </div>
                    </div>
                    <span className="shrink-0 font-label text-label-lg text-light-secondary tabular-nums">
                      {period === 'week' ? row.weekPts : row.monthPts}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Redemption History */}
            <section aria-label="Lịch sử đổi thưởng" className="flex flex-col gap-2.5">
              <h2 className="font-headline text-headline-md text-light-secondary">
                Lịch sử đổi thưởng
              </h2>
              <div className="flex flex-col gap-2">
                {redemptionHistory.map((item) => (
                  <div
                    key={item.id}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 flex items-center justify-between gap-3 shadow-sm"
                  >
                    <div>
                      <p className="font-label text-label-lg text-light-on-surface">{item.title}</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {item.date} • {item.status}
                      </p>
                    </div>
                    <span className="shrink-0 font-label text-label-md text-light-error tabular-nums">
                      -{item.points.toLocaleString('vi-VN')} điểm
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};
