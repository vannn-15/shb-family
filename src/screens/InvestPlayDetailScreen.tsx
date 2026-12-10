import React, { useState } from 'react';
import { ContextualHeader, MaterialIcon } from '../components/CommonUI';
import { formatShortD, formatVND, useAppState } from '../context/AppStateContext';

export const InvestPlayDetailScreen: React.FC = () => {
  const { stocks, selectedTicker, virtualCash, executeSimulatedOrder } = useAppState();
  const [ticker, setTicker] = useState(selectedTicker);
  const [mode, setMode] = useState<'buy' | 'sell'>('buy');
  const [qtyStr, setQtyStr] = useState('100');
  const [orderStatus, setOrderStatus] = useState<{ ok: boolean; message: string } | null>(null);

  const stock = stocks.find((s) => s.ticker === ticker) ?? stocks[0];
  const qty = Math.max(0, parseInt(qtyStr || '0', 10) || 0);
  const estimate = qty * stock.price;
  const remainingCash = mode === 'buy' ? virtualCash - estimate : virtualCash + estimate;
  const isUp = stock.changePercent >= 0;

  const handleSubmit = () => {
    const res = executeSimulatedOrder(stock.ticker, mode, qty);
    setOrderStatus(res);
  };

  return (
    <div className="flex flex-col flex-1">
      <ContextualHeader
        title={stock.ticker}
        subtitle={stock.name}
        backTo="investplay"
        backLabel="Quay lại InvestPlay"
        rightSlot={
          <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
            <MaterialIcon name="science" className="text-body-sm" />
            <span>TIỀN ẢO – MÔ PHỎNG</span>
          </span>
        }
      />

      <main className="flex-1 px-4 md:px-6 pt-4 pb-6 flex flex-col gap-5">
        {/* Quick Ticker Switcher */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {stocks.map((s) => (
            <button
              key={s.ticker}
              type="button"
              onClick={() => {
                setTicker(s.ticker);
                setOrderStatus(null);
              }}
              className={`px-3.5 py-1.5 rounded-full font-mono text-mono-md transition-colors ${
                s.ticker === stock.ticker
                  ? 'bg-light-secondary text-light-on-secondary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-secondary hover:bg-light-surface-container-low'
              }`}
            >
              {s.ticker}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-6 flex flex-col gap-5">
            {/* Price & Chart Card */}
            <section
              aria-label="Biểu đồ giá mô phỏng"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex flex-col gap-4 shadow-sm"
            >
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Giá mô phỏng hiện tại
                  </span>
                  <p className="font-display text-display-lg-mobile text-light-secondary tabular-nums">
                    {formatVND(stock.price)}
                  </p>
                </div>
                <span
                  className={`shrink-0 px-2.5 py-1 rounded-full font-label text-label-md tabular-nums ${
                    isUp
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-light-error-container text-light-on-error-container'
                  }`}
                >
                  {isUp ? '+' : ''}
                  {stock.changeAmount.toLocaleString('vi-VN')} đ ({isUp ? '+' : ''}
                  {stock.changePercent.toLocaleString('vi-VN', {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}
                  %)
                </span>
              </div>

              {/* SVG Price Chart */}
              <div className="w-full h-36 rounded-md bg-light-surface-container-low p-3 flex items-end">
                <svg
                  className="w-full h-full"
                  viewBox="0 0 300 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <polyline
                    points={stock.chartPoints}
                    fill="none"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={isUp ? 'stroke-success' : 'stroke-light-error'}
                  />
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-light-outline-variant">
                <div className="flex flex-col">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Mở cửa
                  </span>
                  <span className="font-label text-label-md text-light-on-surface tabular-nums">
                    {formatShortD(stock.openPrice)}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Cao nhất
                  </span>
                  <span className="font-label text-label-md text-success tabular-nums">
                    {formatShortD(stock.highPrice)}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Thấp nhất
                  </span>
                  <span className="font-label text-label-md text-light-error tabular-nums">
                    {formatShortD(stock.lowPrice)}
                  </span>
                </div>
              </div>
            </section>

            {/* Company Info */}
            <section
              aria-label="Thông tin doanh nghiệp cơ bản"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-2 shadow-sm"
            >
              <h2 className="font-title text-title-md text-light-secondary">
                Thông tin doanh nghiệp
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {stock.description}
              </p>
            </section>
          </div>

          <div className="md:col-span-6 flex flex-col gap-5">
            {/* Virtual Holdings */}
            <section aria-label="Tài sản mô phỏng hiện có" className="grid grid-cols-2 gap-3">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 flex flex-col gap-1 shadow-sm">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Tiền ảo khả dụng
                </span>
                <p className="font-title text-title-md text-light-secondary tabular-nums">
                  {formatVND(virtualCash)}
                </p>
              </div>
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 flex flex-col gap-1 shadow-sm">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Đang nắm giữ
                </span>
                <p className="font-title text-title-md text-light-secondary tabular-nums">
                  {stock.shares.toLocaleString('vi-VN')} cổ phiếu
                </p>
              </div>
            </section>

            {/* Buy / Sell Action Buttons */}
            <section className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setMode('buy');
                  setOrderStatus(null);
                }}
                className={`px-4 py-3 rounded-md font-label text-label-lg transition-all ${
                  mode === 'buy'
                    ? 'bg-success text-on-success shadow-sm'
                    : 'bg-success-container text-on-success-container'
                }`}
              >
                Mua mô phỏng
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('sell');
                  setOrderStatus(null);
                }}
                className={`px-4 py-3 rounded-md font-label text-label-lg transition-all ${
                  mode === 'sell'
                    ? 'bg-light-primary-container text-light-on-primary-container shadow-sm'
                    : 'bg-light-error-container text-light-on-error-container'
                }`}
              >
                Bán mô phỏng
              </button>
            </section>

            {/* Simulated Order Form */}
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex flex-col gap-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-light-secondary">
                  {mode === 'buy' ? 'Đặt lệnh Mua mô phỏng' : 'Đặt lệnh Bán mô phỏng'}
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                  TIỀN ẢO
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="qty-input"
                  className="font-label text-label-md text-light-secondary"
                >
                  Số lượng cổ phiếu
                </label>
                <input
                  id="qty-input"
                  type="number"
                  min="10"
                  step="10"
                  value={qtyStr}
                  onChange={(e) => setQtyStr(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface tabular-nums"
                />
              </div>

              <div className="flex flex-col gap-2 p-3 rounded-md bg-light-surface-container-low">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Giá trị dự kiến
                  </span>
                  <span className="font-label text-label-lg text-light-secondary tabular-nums">
                    {formatVND(estimate)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Tiền ảo sau lệnh
                  </span>
                  <span className="font-label text-label-md text-light-on-surface tabular-nums">
                    {formatVND(remainingCash)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                className={`w-full px-4 py-3 rounded-md font-label text-label-lg transition-colors ${
                  mode === 'buy'
                    ? 'bg-success text-on-success hover:opacity-90'
                    : 'bg-light-primary-container text-light-on-primary-container hover:bg-light-primary'
                }`}
              >
                {mode === 'buy' ? 'Xác nhận mua mô phỏng' : 'Xác nhận bán mô phỏng'}
              </button>

              {orderStatus && (
                <div
                  role="status"
                  className={`p-3 rounded-md flex items-center gap-2 ${
                    orderStatus.ok
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-light-error-container text-light-on-error-container'
                  }`}
                >
                  <MaterialIcon
                    name={orderStatus.ok ? 'check_circle' : 'error'}
                    className="text-title-md shrink-0"
                  />
                  <span className="font-body text-body-md">{orderStatus.message}</span>
                </div>
              )}
            </section>

            <p className="font-body text-body-sm text-light-on-surface-variant text-center px-2">
              Dữ liệu giá chỉ mang tính minh họa phục vụ học tập. Không liên kết lệnh chứng khoán
              thật.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};
