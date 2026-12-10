import React, { useState } from 'react';
import { ContextualHeader, MaterialIcon } from '../components/CommonUI';
import { formatShortD } from '../context/AppStateContext';

export const InvestPlayCompareScreen: React.FC = () => {
  const [principalStr, setPrincipalStr] = useState('20000000');
  const [months, setMonths] = useState<3 | 6 | 12 | 24>(12);
  const [saveRateStr, setSaveRateStr] = useState('5.5');
  const [investRateStr, setInvestRateStr] = useState('12.0');

  const principal = Math.max(0, parseFloat(principalStr || '0') || 0);
  const saveRate = (parseFloat(saveRateStr || '0') || 0) / 100;
  const investRate = (parseFloat(investRateStr || '0') || 0) / 100;
  const years = months / 12;

  const saveProfit = Math.round(principal * saveRate * years);
  const saveTotal = principal + saveProfit;
  const investProfit = Math.round(principal * investRate * years);
  const investTotal = principal + investProfit;
  const diff = investTotal - saveTotal;

  // Dynamic chart endpoints scaled cleanly within SVG viewBox 0..300 x 0..100
  const maxGrowth = Math.max(1, saveRate * years, investRate * years, 0.25);
  const saveEndY = Math.max(12, 85 - ((saveRate * years) / maxGrowth) * 68);
  const investEndY = Math.max(12, Math.min(92, 85 - ((investRate * years) / maxGrowth) * 68));

  const savePoints = `0,85 75,${85 - (85 - saveEndY) * 0.25} 150,${
    85 - (85 - saveEndY) * 0.5
  } 225,${85 - (85 - saveEndY) * 0.75} 300,${saveEndY.toFixed(1)}`;
  const investPoints = `0,85 75,${85 - (85 - investEndY) * 0.2} 150,${
    85 - (85 - investEndY) * 0.45
  } 225,${85 - (85 - investEndY) * 0.72} 300,${investEndY.toFixed(1)}`;

  return (
    <div className="flex flex-col flex-1">
      <ContextualHeader
        title="So sánh Tiết kiệm & Đầu tư"
        backTo="investplay"
        backLabel="Quay lại InvestPlay"
        rightSlot={
          <span className="shrink-0 px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
            GIẢ ĐỊNH
          </span>
        }
      />

      <main className="flex-1 px-4 md:px-6 pt-4 pb-6 flex flex-col gap-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          {/* Input Parameters Card */}
          <section
            aria-label="Thông số giả định"
            className="md:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex flex-col gap-4 shadow-sm"
          >
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="init-amount"
                className="font-label text-label-md text-light-secondary"
              >
                Số tiền ban đầu (VNĐ)
              </label>
              <input
                id="init-amount"
                type="number"
                step="1000000"
                value={principalStr}
                onChange={(e) => setPrincipalStr(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface tabular-nums"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-secondary">
                Thời gian dự kiến
              </span>
              <div className="grid grid-cols-4 gap-2">
                {([3, 6, 12, 24] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMonths(m)}
                    className={`py-2 rounded-md font-label text-label-md transition-colors ${
                      months === m
                        ? 'bg-light-primary-container text-light-on-primary-container'
                        : 'bg-light-surface-container-low text-light-secondary hover:bg-light-secondary-container'
                    }`}
                  >
                    {m} tháng
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="save-rate"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  Lãi tiết kiệm (%/năm)
                </label>
                <input
                  id="save-rate"
                  type="number"
                  step="0.5"
                  value={saveRateStr}
                  onChange={(e) => setSaveRateStr(e.target.value)}
                  className="w-full px-3 py-2 rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface tabular-nums"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="invest-rate"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  Sinh lời đầu tư (%/năm)
                </label>
                <input
                  id="invest-rate"
                  type="number"
                  step="0.5"
                  value={investRateStr}
                  onChange={(e) => setInvestRateStr(e.target.value)}
                  className="w-full px-3 py-2 rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface tabular-nums"
                />
              </div>
            </div>
          </section>

          <div className="md:col-span-7 flex flex-col gap-5">
            {/* Two Comparison Cards */}
            <section aria-label="Kết quả so sánh" className="grid grid-cols-2 gap-3 items-stretch">
              {/* Card 1: Savings */}
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 flex flex-col justify-between gap-2.5 shadow-sm">
                <div className="flex flex-col gap-1">
                  <span className="self-start px-2 py-0.5 rounded-full bg-light-secondary-container text-light-secondary font-label text-label-sm">
                    Gửi tiết kiệm
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Lãi dự kiến
                  </span>
                  <p className="font-label text-label-lg text-light-secondary tabular-nums">
                    +{formatShortD(saveProfit)}
                  </p>
                </div>
                <div className="pt-2 border-t border-light-outline-variant">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Cuối kỳ
                  </span>
                  <p className="font-title text-title-md text-light-secondary tabular-nums">
                    {formatShortD(saveTotal)}
                  </p>
                </div>
              </article>

              {/* Card 2: Investing */}
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 flex flex-col justify-between gap-2.5 shadow-sm">
                <div className="flex flex-col gap-1">
                  <span className="self-start px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                    Đầu tư giả định
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Lãi/lỗ dự kiến
                  </span>
                  <p
                    className={`font-label text-label-lg tabular-nums ${
                      investProfit >= 0 ? 'text-success' : 'text-light-error'
                    }`}
                  >
                    {investProfit >= 0 ? '+' : ''}
                    {formatShortD(investProfit)}
                  </p>
                </div>
                <div className="pt-2 border-t border-light-outline-variant">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Cuối kỳ
                  </span>
                  <p
                    className={`font-title text-title-md tabular-nums ${
                      investProfit >= 0 ? 'text-success' : 'text-light-error'
                    }`}
                  >
                    {formatShortD(investTotal)}
                  </p>
                </div>
              </article>
            </section>

            {/* Dual-Line Comparison Chart */}
            <section
              aria-label="Biểu đồ so sánh theo thời gian"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex flex-col gap-3 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-title text-title-md text-light-secondary">
                  Tăng trưởng giả định
                </h2>
                <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm tabular-nums">
                  Chênh lệch {diff >= 0 ? '+' : ''}
                  {formatShortD(diff)}
                </span>
              </div>

              <div className="w-full h-36 rounded-md bg-light-surface-container-low p-3">
                <svg
                  className="w-full h-full"
                  viewBox="0 0 300 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <polyline
                    points={savePoints}
                    fill="none"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="stroke-light-secondary"
                  />
                  <polyline
                    points={investPoints}
                    fill="none"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="stroke-success"
                  />
                </svg>
              </div>

              <div className="flex items-center justify-center gap-5">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-1 rounded-full bg-light-secondary" />
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Gửi tiết kiệm
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-1 rounded-full bg-success" />
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Đầu tư giả định
                  </span>
                </div>
              </div>

              <p className="font-body text-body-md text-light-on-surface bg-light-surface-container-low rounded-md p-3 text-pretty">
                Theo giả định {months} tháng, đầu tư có giá trị cuối kỳ chênh lệch{' '}
                {diff.toLocaleString('vi-VN')} VNĐ so với gửi tiết kiệm, nhưng đi kèm biến động thị
                trường.
              </p>
            </section>

            {/* Mandatory Risk Warning */}
            <section
              aria-label="Lưu ý quan trọng"
              className="rounded-lg p-3.5 bg-warning-container/60 border border-warning/30 flex items-start gap-2.5"
            >
              <MaterialIcon name="info" className="text-warning text-title-md shrink-0 mt-0.5" />
              <p className="font-body text-body-sm text-on-warning-container text-pretty">
                Kết quả đầu tư chỉ là giả định phục vụ mục đích học tập, không phản ánh lợi nhuận
                thực tế. Đầu tư có thể phát sinh thua lỗ. Lãi suất tiết kiệm và lợi nhuận đầu tư
                thực tế có thể thay đổi.
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};
