import React from 'react';
import { ContextualHeader, MaterialIcon } from '../components/CommonUI';
import { useAppState } from '../context/AppStateContext';

export const HealthConnectScreen: React.FC = () => {
  const {
    appleHealthConnected,
    googleFitConnected,
    stepsToday,
    lastSyncTime,
    toggleAppleHealth,
    toggleGoogleFit,
  } = useAppState();

  const anyConnected = appleHealthConnected || googleFitConnected;

  return (
    <div className="flex flex-col flex-1">
      <ContextualHeader
        title="Dữ liệu sức khỏe"
        backTo="step2cash"
        backLabel="Quay lại Step2Cash"
        rightSlot={
          <span
            className={`shrink-0 px-2.5 py-1 rounded-full font-label text-label-sm ${
              anyConnected
                ? 'bg-success-container text-on-success-container'
                : 'bg-light-error-container text-light-on-error-container'
            }`}
          >
            {anyConnected ? 'Đã đồng bộ' : 'Chưa kết nối'}
          </span>
        }
      />

      <main className="flex-1 px-4 md:px-6 pt-4 pb-6 flex flex-col gap-5 max-w-2xl">
        {/* Apple Health Card */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex flex-col gap-3 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-primary-container/10 text-light-primary-container shrink-0">
                <MaterialIcon name="favorite" filled className="text-headline-md" />
              </span>
              <div>
                <h2 className="font-title text-title-md text-light-secondary">Apple Health</h2>
                <p
                  className={`font-body text-body-sm ${
                    appleHealthConnected ? 'text-success' : 'text-light-error'
                  }`}
                >
                  {appleHealthConnected
                    ? `Đang kết nối • Đồng bộ lúc ${lastSyncTime}`
                    : 'Đã ngắt kết nối'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={toggleAppleHealth}
              className={`shrink-0 px-3 py-1.5 rounded-md font-label text-label-sm transition-colors ${
                appleHealthConnected
                  ? 'border border-light-outline-variant text-light-error hover:bg-light-error-container/20'
                  : 'bg-light-secondary text-light-on-secondary'
              }`}
            >
              {appleHealthConnected ? 'Ngắt kết nối' : 'Kết nối lại'}
            </button>
          </div>
          <div className="p-3 rounded-md bg-light-surface-container-low flex items-center justify-between">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Bước chân hợp lệ hôm nay
            </span>
            <span className="font-label text-label-lg text-light-secondary tabular-nums">
              {stepsToday.toLocaleString('vi-VN')} bước
            </span>
          </div>
        </article>

        {/* Google Fit / Health Connect Card */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-secondary-container text-light-secondary shrink-0">
              <MaterialIcon name="directions_run" className="text-headline-md" />
            </span>
            <div>
              <h2 className="font-title text-title-md text-light-secondary">
                Health Connect / Google Fit
              </h2>
              <p
                className={`font-body text-body-sm ${
                  googleFitConnected ? 'text-success' : 'text-light-on-surface-variant'
                }`}
              >
                {googleFitConnected
                  ? 'Đã kết nối Health Connect'
                  : 'Chưa kết nối (dành cho Android)'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={toggleGoogleFit}
            className={`shrink-0 px-3 py-1.5 rounded-md font-label text-label-sm transition-colors ${
              googleFitConnected
                ? 'border border-light-outline-variant text-light-error'
                : 'bg-light-secondary text-light-on-secondary'
            }`}
          >
            {googleFitConnected ? 'Ngắt kết nối' : 'Kết nối'}
          </button>
        </article>

        {/* Anti-fraud & Data Privacy Rules */}
        <section
          aria-label="Quy tắc xác thực và quyền riêng tư"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-2.5 shadow-sm"
        >
          <h2 className="font-title text-title-md text-light-secondary">
            Bảo mật &amp; Chống gian lận
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
            • Step2Cash chỉ đọc dữ liệu số bước chân và quãng đường, không truy cập thông tin y tế
            nhạy cảm khác.
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
            • Hệ thống tự động lọc dữ liệu trùng lặp hoặc bất thường và giới hạn điểm thưởng tối đa
            mỗi ngày.
          </p>
        </section>
      </main>
    </div>
  );
};
