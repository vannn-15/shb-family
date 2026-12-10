import React, { useState } from 'react';
import { ContextualHeader, SafeImage } from '../components/CommonUI';
import { useAppState } from '../context/AppStateContext';
import { IMAGES } from '../data/initialData';

export const Step2CashChallengeScreen: React.FC = () => {
  const { join7dChallenge } = useAppState();
  const [confirmed, setConfirmed] = useState(false);

  const handleJoin = () => {
    join7dChallenge();
    setConfirmed(true);
  };

  return (
    <div className="flex flex-col flex-1">
      <ContextualHeader
        title="Chi tiết thử thách"
        backTo="step2cash"
        backLabel="Quay lại Step2Cash"
        rightSlot={
          <span className="shrink-0 px-2.5 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
            +500 điểm
          </span>
        }
      />

      <main className="flex-1 px-4 md:px-6 pt-4 pb-6 flex flex-col gap-5 max-w-2xl">
        {/* Challenge Hero */}
        <section
          aria-label="Thông tin thử thách"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col gap-4 shadow-sm"
        >
          <SafeImage
            src={IMAGES.step2CashWalker}
            alt="Thử thách đi bộ 7 ngày"
            fallbackIcon="directions_walk"
            className="w-full h-40 object-cover rounded-lg border border-light-outline-variant"
          />

          <div className="flex flex-col gap-1.5">
            <span className="self-start px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-secondary font-label text-label-sm">
              Chuỗi vận động
            </span>
            <h2 className="font-headline text-headline-lg-mobile text-light-secondary">
              Duy trì đi bộ 7 ngày liên tiếp
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Hoàn thành tối thiểu 6.000 bước hợp lệ mỗi ngày trong 7 ngày liên tục để nhận thưởng
              Step2Point.
            </p>
          </div>

          <div className="flex flex-col gap-1.5 pt-2 border-t border-light-outline-variant">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-secondary">Tiến độ hiện tại</span>
              <span className="font-label text-label-lg text-light-primary-container tabular-nums">
                5 / 7 ngày (71,4%)
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-light-surface-container-low overflow-hidden">
              <div className="h-full rounded-full bg-light-primary-container" style={{ width: '71.4%' }} />
            </div>
          </div>
        </section>

        {/* Challenge Details */}
        <section
          aria-label="Điều kiện và thời gian"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg divide-y divide-light-outline-variant shadow-sm"
        >
          <div className="p-3.5 flex items-center justify-between gap-2">
            <span className="font-body text-body-md text-light-on-surface-variant">
              Thời gian áp dụng
            </span>
            <span className="font-label text-label-md text-light-secondary tabular-nums">
              01/12 – 07/12/2026
            </span>
          </div>
          <div className="p-3.5 flex items-center justify-between gap-2">
            <span className="font-body text-body-md text-light-on-surface-variant">
              Điều kiện mỗi ngày
            </span>
            <span className="font-label text-label-md text-light-secondary tabular-nums">
              ≥ 6.000 bước hợp lệ
            </span>
          </div>
          <div className="p-3.5 flex items-center justify-between gap-2">
            <span className="font-body text-body-md text-light-on-surface-variant">
              Phần thưởng
            </span>
            <span className="font-label text-label-md text-warning tabular-nums">
              +500 Step2Point
            </span>
          </div>
        </section>

        {/* CTA */}
        <button
          type="button"
          onClick={handleJoin}
          className={`w-full py-3.5 rounded-md font-label text-label-lg transition-colors ${
            confirmed
              ? 'bg-success text-on-success'
              : 'bg-light-primary-container text-light-on-primary-container hover:bg-light-primary'
          }`}
        >
          {confirmed
            ? 'Đã ghi nhận tham gia thử thách!'
            : 'Đang tham gia • Tiếp tục đi bộ'}
        </button>
      </main>
    </div>
  );
};
