import React, { useState } from 'react';
import { MaterialIcon, SafeImage } from '../components/CommonUI';
import { useAppState } from '../context/AppStateContext';
import { IMAGES } from '../data/initialData';

export const Step2CashScreen: React.FC = () => {
  const {
    navigate,
    stepsToday,
    stepGoal,
    step2Points,
    appleHealthConnected,
    googleFitConnected,
    lastSyncTime,
    syncHealthSteps,
    challenge5kClaimed,
    claim5kChallenge,
  } = useAppState();

  const [syncing, setSyncing] = useState(false);

  const pct = Math.min(100, (stepsToday / stepGoal) * 100);
  const circumference = 2 * Math.PI * 50; // ~314.16
  const dashOffset = circumference * (1 - pct / 100);
  const remainingSteps = Math.max(0, stepGoal - stepsToday);
  const dailyEstPoints = Math.min(300, Math.round(stepsToday / 50));

  const isAnyHealthConnected = appleHealthConnected || googleFitConnected;
  const healthLabel = appleHealthConnected
    ? 'Apple Health đã kết nối'
    : googleFitConnected
    ? 'Health Connect đã kết nối'
    : 'Chưa kết nối nền tảng sức khỏe';

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      syncHealthSteps();
      setSyncing(false);
    }, 250);
  };

  return (
    <div className="flex flex-col flex-1">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant px-4 md:px-6 py-3 flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <h1 className="font-headline text-headline-md text-light-secondary">Step2Cash</h1>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Đi bộ khỏe – Tích điểm hay
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('step2cash-rewards')}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container hover:opacity-90 transition-opacity"
          >
            <MaterialIcon name="stars" filled className="text-body-sm" />
            <span className="font-label text-label-md tabular-nums">
              {step2Points.toLocaleString('vi-VN')} điểm
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 md:px-6 pt-4 pb-6 flex flex-col gap-5">
        {/* Health Platform Sync Status */}
        <section
          aria-label="Kết nối nền tảng sức khỏe"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg px-3.5 py-2.5 flex items-center justify-between gap-2 shadow-sm"
        >
          <button
            type="button"
            onClick={() => navigate('health-connect')}
            className="flex items-center gap-2.5 text-left min-w-0"
          >
            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                isAnyHealthConnected ? 'bg-success' : 'bg-light-error'
              }`}
            />
            <div className="flex flex-col min-w-0">
              <span className="font-label text-label-md text-light-on-surface truncate">
                {healthLabel}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant truncate">
                {isAnyHealthConnected
                  ? `Đồng bộ gần nhất: ${lastSyncTime}`
                  : 'Nhấn để kết nối Apple Health / Google Fit'}
              </span>
            </div>
          </button>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate('health-connect')}
              className="hidden sm:inline-flex px-2.5 py-1.5 rounded-md border border-light-outline-variant text-light-secondary font-label text-label-md hover:bg-light-surface-container-low"
            >
              Thiết bị
            </button>
            <button
              type="button"
              onClick={handleSync}
              disabled={!isAnyHealthConnected}
              className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-md hover:bg-light-surface-container-high transition-colors disabled:opacity-50"
            >
              <MaterialIcon
                name="sync"
                className={`text-body-md ${syncing ? 'animate-spin' : ''}`}
              />
              <span>Đồng bộ</span>
            </button>
          </div>
        </section>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          {/* Main Step Progress Ring Card */}
          <section
            aria-label="Tiến độ bước chân hôm nay"
            className="md:col-span-6 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col gap-4 shadow-sm"
          >
            <div className="flex items-center justify-between gap-4">
              {/* Circular Progress Ring */}
              <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
                <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    strokeWidth="10"
                    className="stroke-light-surface-container-low"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    className="stroke-light-primary-container transition-all duration-300"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-headline text-headline-lg-mobile text-light-secondary tabular-nums">
                    {stepsToday.toLocaleString('vi-VN')}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    / {stepGoal.toLocaleString('vi-VN')} bước
                  </span>
                </div>
              </div>

              {/* Walker Illustration + Daily Points */}
              <div className="flex-1 flex flex-col gap-2">
                <SafeImage
                  src={IMAGES.step2CashWalker}
                  alt="Minh họa đi bộ Step2Cash"
                  fallbackIcon="directions_walk"
                  className="w-full h-24 object-cover rounded-md border border-light-outline-variant"
                />
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Hoàn thành
                  </span>
                  <span className="font-label text-label-lg text-light-primary-container tabular-nums">
                    {pct.toLocaleString('vi-VN', { maximumFractionDigits: 1 })}%
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
              <div className="flex flex-col">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Dự kiến hôm nay (tối đa 300/ngày)
                </span>
                <span className="font-title text-title-md text-warning tabular-nums">
                  +{dailyEstPoints} Step2Point
                </span>
              </div>
              <button
                type="button"
                onClick={() => navigate('step2cash-rewards')}
                className="shrink-0 px-4 py-2.5 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md hover:bg-light-primary transition-colors"
              >
                Đổi thưởng
              </button>
            </div>
          </section>

          {/* Weekly Activity Chart */}
          <section
            aria-label="Thống kê hoạt động tuần"
            className="md:col-span-6 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col justify-between gap-4 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-light-secondary">Thống kê tuần</h2>
              <span className="font-label text-label-md text-light-secondary tabular-nums">
                {(42070 + stepsToday).toLocaleString('vi-VN')} bước
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2 items-end h-28 pt-2">
              {[
                { day: 'T2', height: 60, cls: 'bg-light-secondary-container', txt: 'text-light-on-surface-variant' },
                { day: 'T3', height: 82, cls: 'bg-light-secondary-container', txt: 'text-light-on-surface-variant' },
                { day: 'T4', height: 100, cls: 'bg-light-secondary', txt: 'text-light-secondary' },
                { day: 'T5', height: 75, cls: 'bg-light-secondary-container', txt: 'text-light-on-surface-variant' },
                { day: 'T6', height: 68, cls: 'bg-light-secondary-container', txt: 'text-light-on-surface-variant' },
                { day: 'T7', height: Math.max(15, Math.round(pct)), cls: 'bg-light-primary-container', txt: 'text-light-primary-container' },
                { day: 'CN', height: 12, cls: 'bg-light-surface-container-low', txt: 'text-light-outline' },
              ].map((bar) => (
                <div key={bar.day} className="flex flex-col items-center gap-1.5 h-full justify-end">
                  <div
                    className={`w-full rounded-t-sm transition-all duration-300 ${bar.cls}`}
                    style={{ height: `${bar.height}%` }}
                  />
                  <span className={`font-label text-label-sm ${bar.txt}`}>{bar.day}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-light-outline-variant">
              <div className="flex flex-col">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Ngày vận động nhất
                </span>
                <span className="font-label text-label-lg text-light-secondary tabular-nums">
                  Thứ 4 (10.420 bước)
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Chuỗi liên tiếp
                </span>
                <span className="font-label text-label-lg text-light-secondary tabular-nums">
                  5 ngày đạt mục tiêu
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Daily Challenges */}
        <section aria-label="Thử thách hằng ngày" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-light-secondary">
              Thử thách hằng ngày
            </h2>
            <button
              type="button"
              onClick={() => navigate('step2cash-challenge')}
              className="font-label text-label-md text-light-primary-container hover:underline"
            >
              Chi tiết chuỗi 7 ngày
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Challenge 1: Completed */}
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col justify-between gap-2.5 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-title text-title-md text-light-secondary">
                    Chinh phục 5.000 bước
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    5.000 / 5.000 bước • +100 điểm
                  </p>
                </div>
                <button
                  type="button"
                  disabled={challenge5kClaimed}
                  onClick={claim5kChallenge}
                  className={`shrink-0 px-3.5 py-2 rounded-md font-label text-label-md transition-opacity ${
                    challenge5kClaimed
                      ? 'bg-light-surface-container-low text-light-on-surface-variant cursor-default'
                      : 'bg-success text-on-success hover:opacity-90'
                  }`}
                >
                  {challenge5kClaimed ? 'Đã nhận +100' : 'Nhận thưởng'}
                </button>
              </div>
              <div className="w-full h-2 rounded-full bg-light-surface-container-low overflow-hidden">
                <div className="h-full rounded-full bg-success w-full" />
              </div>
            </article>

            {/* Challenge 2: In Progress */}
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col justify-between gap-2.5 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-title text-title-md text-light-secondary">
                    Mục tiêu 10.000 bước
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {remainingSteps > 0
                      ? `Còn ${remainingSteps.toLocaleString('vi-VN')} bước nữa • +150 điểm`
                      : 'Đã đạt mục tiêu • +150 điểm'}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-md tabular-nums">
                  {pct.toLocaleString('vi-VN', { maximumFractionDigits: 1 })}%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-light-surface-container-low overflow-hidden">
                <div
                  className="h-full rounded-full bg-warning transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </article>

            {/* Challenge 3: 7-day Streak */}
            <article
              onClick={() => navigate('step2cash-challenge')}
              className="cursor-pointer bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col justify-between gap-2.5 shadow-sm hover:border-light-secondary/40 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-title text-title-md text-light-secondary">
                    Duy trì đi bộ 7 ngày liên tiếp
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    5 / 7 ngày • Thưởng +500 điểm
                  </p>
                </div>
                <span className="shrink-0 px-2.5 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-md tabular-nums">
                  5/7 ngày
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-light-surface-container-low overflow-hidden">
                <div className="h-full rounded-full bg-light-secondary" style={{ width: '71.4%' }} />
              </div>
            </article>
          </div>
        </section>

        {/* Transparency Note */}
        <p className="font-body text-body-sm text-light-on-surface-variant text-center px-2">
          Chỉ ghi nhận bước chân hợp lệ từ Apple Health/Google Fit, giới hạn tối đa 300
          Step2Point/ngày để đảm bảo công bằng.
        </p>
      </main>
    </div>
  );
};
