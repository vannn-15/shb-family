import React, { useState } from 'react';
import { MaterialIcon, ModalDialog } from '../components/CommonUI';
import { formatShortD, formatVND, useAppState } from '../context/AppStateContext';

export const InvestPlayScreen: React.FC = () => {
  const {
    navigate,
    stocks,
    virtualCash,
    completedLessons,
    simulatedTradesCount,
    completeLesson,
  } = useAppState();

  const [lessonOpen, setLessonOpen] = useState(false);

  const stockMarketValue = stocks.reduce((sum, s) => sum + s.shares * s.price, 0);
  const stockCostValue = stocks.reduce((sum, s) => sum + s.shares * s.costBasis, 0);
  const totalVirtualAssets = virtualCash + stockMarketValue;
  const simulatedGain = stockMarketValue - stockCostValue;
  const simulatedGainPct = (simulatedGain / 100000000) * 100;

  return (
    <div className="flex flex-col flex-1">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant px-4 md:px-6 py-3 flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <h1 className="font-headline text-headline-md text-light-secondary">InvestPlay</h1>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Học đầu tư – Vững tương lai
          </span>
        </div>
        <span
          role="status"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container shrink-0"
        >
          <MaterialIcon name="science" className="text-body-sm" />
          <span className="font-label text-label-sm whitespace-nowrap">TIỀN ẢO – MÔ PHỎNG</span>
        </span>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 md:px-6 pt-4 pb-6 flex flex-col gap-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-5 flex flex-col gap-4">
            {/* Level & Learning Progress */}
            <section
              aria-label="Cấp độ học tập"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 flex items-center justify-between gap-3 shadow-sm"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-secondary-container text-light-secondary font-headline text-title-md shrink-0">
                  Lv.{completedLessons >= 5 ? 4 : 3}
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-lg text-light-secondary truncate">
                    Nhà đầu tư Khám phá
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    Hoàn thành {completedLessons}/5 bài học cơ bản
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLessonOpen(true)}
                className="shrink-0 px-3 py-1.5 rounded-md bg-light-secondary text-light-on-secondary font-label text-label-md hover:opacity-90 transition-opacity"
              >
                Học ngay
              </button>
            </section>

            {/* Virtual Portfolio Card */}
            <section
              aria-label="Danh mục đầu tư mô phỏng"
              className="bg-light-secondary text-light-on-secondary rounded-xl p-5 flex flex-col gap-3.5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-lg text-light-on-secondary">
                  Danh mục mô phỏng
                </span>
                <span className="shrink-0 px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                  KHÔNG PHẢI TIỀN THẬT
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <p className="font-display text-display-lg-mobile text-light-on-secondary tabular-nums">
                  {formatVND(totalVirtualAssets)}
                </p>
                <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md tabular-nums">
                  {simulatedGainPct >= 0 ? '+' : ''}
                  {simulatedGainPct.toLocaleString('vi-VN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                  %
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-light-on-secondary/15">
                <div className="flex flex-col">
                  <span className="font-body text-body-sm text-light-on-secondary/80">
                    Tiền ảo còn lại
                  </span>
                  <span className="font-label text-label-lg text-light-on-secondary tabular-nums">
                    {formatVND(virtualCash)}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-body text-body-sm text-light-on-secondary/80">
                    Lãi mô phỏng
                  </span>
                  <span className="font-label text-label-lg text-success-container tabular-nums">
                    {simulatedGain >= 0 ? '+' : ''}
                    {formatVND(simulatedGain)}
                  </span>
                </div>
              </div>
            </section>

            {/* Market Overview */}
            <section aria-label="Tổng quan thị trường mô phỏng" className="grid grid-cols-2 gap-3">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3 flex items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-mono-md text-light-secondary">VN-INDEX</span>
                  <p className="font-label text-label-lg text-light-on-surface tabular-nums">
                    1.268,40
                  </p>
                </div>
                <span className="font-label text-label-md text-success tabular-nums">+0,82%</span>
              </div>
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3 flex items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-mono-md text-light-secondary">VN30</span>
                  <p className="font-label text-label-lg text-light-on-surface tabular-nums">
                    1.312,15
                  </p>
                </div>
                <span className="font-label text-label-md text-success tabular-nums">+1,05%</span>
              </div>
            </section>

            {/* InvestPlay Quick Feature Links */}
            <section aria-label="Công cụ InvestPlay" className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => navigate('investplay-compare')}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3 flex items-center gap-2.5 hover:bg-light-surface-container-low shadow-sm text-left transition-colors"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-tertiary-container text-light-on-tertiary-container shrink-0">
                  <MaterialIcon name="compare_arrows" className="text-title-md" />
                </span>
                <span className="font-label text-label-md text-light-secondary">
                  So sánh Tiết kiệm
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigate('investplay-portfolio')}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3 flex items-center gap-2.5 hover:bg-light-surface-container-low shadow-sm text-left transition-colors"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-secondary-container text-light-secondary shrink-0">
                  <MaterialIcon name="pie_chart" className="text-title-md" />
                </span>
                <span className="font-label text-label-md text-light-secondary">
                  Danh mục mô phỏng
                </span>
              </button>
            </section>
          </div>

          <div className="md:col-span-7 flex flex-col gap-5">
            {/* Watchlist & Popular Stocks */}
            <section aria-label="Cổ phiếu được quan tâm" className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-light-secondary">
                  Cổ phiếu mô phỏng
                </h2>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Dữ liệu minh họa
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                {stocks.map((stock) => {
                  const badgeCls =
                    stock.badgeStyle === 'primary'
                      ? 'bg-light-primary-container/10 text-light-primary-container'
                      : stock.badgeStyle === 'secondary'
                      ? 'bg-light-secondary-container text-light-secondary'
                      : 'bg-light-tertiary-container text-light-on-tertiary-container';
                  const isUp = stock.changePercent >= 0;

                  return (
                    <article
                      key={stock.ticker}
                      onClick={() => navigate('investplay-detail', { ticker: stock.ticker })}
                      className="cursor-pointer bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 flex items-center justify-between gap-3 shadow-sm hover:bg-light-surface-container-low transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-md font-mono text-mono-md ${badgeCls}`}
                        >
                          {stock.ticker}
                        </span>
                        <div className="min-w-0">
                          <p className="font-title text-title-md text-light-secondary truncate">
                            {stock.name}
                          </p>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {stock.sector}
                          </p>
                        </div>
                      </div>
                      <svg
                        className="w-12 h-7 shrink-0"
                        viewBox="0 0 60 28"
                        fill="none"
                        aria-hidden="true"
                      >
                        <polyline
                          points={stock.sparklinePoints}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className={isUp ? 'stroke-success' : 'stroke-light-error'}
                        />
                      </svg>
                      <div className="text-right shrink-0">
                        <p className="font-label text-label-lg text-light-on-surface tabular-nums">
                          {formatShortD(stock.price)}
                        </p>
                        <span
                          className={`font-label text-label-md tabular-nums ${
                            isUp ? 'text-success' : 'text-light-error'
                          }`}
                        >
                          {isUp ? '+' : ''}
                          {stock.changePercent.toLocaleString('vi-VN', {
                            minimumFractionDigits: 1,
                            maximumFractionDigits: 1,
                          })}
                          %
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Learning Missions */}
            <section
              aria-label="Nhiệm vụ học tập"
              onClick={() => navigate('investplay-detail', { ticker: 'SHB' })}
              className="cursor-pointer bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex items-center justify-between gap-3 shadow-sm hover:bg-light-surface-container-low transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-secondary-container text-light-secondary shrink-0">
                  <MaterialIcon name="school" className="text-title-md" />
                </span>
                <div>
                  <h3 className="font-title text-title-md text-light-secondary">
                    Nhiệm vụ: Thực hiện 3 giao dịch
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    Đã xong {Math.min(3, simulatedTradesCount)}/3 • Nhận huy hiệu Nhà đầu tư
                  </p>
                </div>
              </div>
              <MaterialIcon name="chevron_right" className="text-light-outline shrink-0" />
            </section>

            <p className="font-body text-body-sm text-light-on-surface-variant text-center px-2">
              InvestPlay là tính năng mô phỏng giáo dục bằng tiền ảo, không phải khuyến nghị đầu tư
              và không liên kết giao dịch chứng khoán thật.
            </p>
          </div>
        </div>
      </main>

      {/* Interactive Micro Lesson Modal */}
      <ModalDialog
        open={lessonOpen}
        onClose={() => setLessonOpen(false)}
        title="Bài học: Đa dạng hóa danh mục"
        icon="school"
      >
        <div className="flex flex-col gap-3">
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Không bỏ tất cả trứng vào một giỏ: khi phân bổ vốn mô phỏng giữa các nhóm ngành như
            Ngân hàng (SHB), Công nghệ (FPT) và Tiêu dùng (VNM), biến động của một cổ phiếu sẽ ít
            ảnh hưởng đến toàn bộ danh mục hơn.
          </p>
          <div className="p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Phần thưởng hoàn thành
            </span>
            <span className="font-label text-label-md text-light-secondary">+100 XP</span>
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setLessonOpen(false)}
              className="px-4 py-2 rounded-md bg-light-surface-container-low text-light-secondary font-label text-label-md"
            >
              Đóng
            </button>
            <button
              type="button"
              onClick={() => {
                completeLesson();
                setLessonOpen(false);
              }}
              className="px-4 py-2 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
            >
              Hoàn thành bài học (+100 XP)
            </button>
          </div>
        </div>
      </ModalDialog>
    </div>
  );
};
