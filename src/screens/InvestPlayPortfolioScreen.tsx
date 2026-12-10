import React from 'react';
import { ContextualHeader } from '../components/CommonUI';
import { formatMillion, formatShortD, formatVND, useAppState } from '../context/AppStateContext';

export const InvestPlayPortfolioScreen: React.FC = () => {
  const { navigate, stocks, virtualCash } = useAppState();

  const totalStockValue = stocks.reduce((sum, s) => sum + s.shares * s.price, 0);
  const totalCostBasis = stocks.reduce((sum, s) => sum + s.shares * s.costBasis, 0);
  const totalAssets = virtualCash + totalStockValue;
  const gainPct = ((totalStockValue - totalCostBasis) / 100000000) * 100;

  const sectorTotals = stocks.reduce<Record<string, number>>((acc, s) => {
    acc[s.sector] = (acc[s.sector] ?? 0) + s.shares * s.price;
    return acc;
  }, {});

  const bankPct = totalStockValue > 0 ? Math.round(((sectorTotals['Ngân hàng'] ?? 0) / totalStockValue) * 100) : 0;
  const techPct = totalStockValue > 0 ? Math.round(((sectorTotals['Công nghệ'] ?? 0) / totalStockValue) * 100) : 0;
  const consPct = Math.max(0, 100 - bankPct - techPct);

  return (
    <div className="flex flex-col flex-1">
      <ContextualHeader
        title="Danh mục mô phỏng"
        backTo="investplay"
        backLabel="Quay lại InvestPlay"
        rightSlot={
          <span className="shrink-0 px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
            TIỀN ẢO
          </span>
        }
      />

      <main className="flex-1 px-4 md:px-6 pt-4 pb-6 flex flex-col gap-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-5 flex flex-col gap-5">
            {/* Portfolio Summary */}
            <section
              aria-label="Tổng quan tài sản ảo"
              className="bg-light-secondary text-light-on-secondary rounded-xl p-5 flex flex-col gap-3 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg text-light-on-secondary">
                  Tổng tài sản ảo
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md tabular-nums">
                  {gainPct >= 0 ? '+' : ''}
                  {gainPct.toLocaleString('vi-VN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                  %
                </span>
              </div>
              <p className="font-display text-display-lg-mobile text-light-on-secondary tabular-nums">
                {formatVND(totalAssets)}
              </p>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-light-on-secondary/15">
                <div className="flex flex-col">
                  <span className="font-body text-body-sm text-light-on-secondary/80">
                    Vốn đã mua
                  </span>
                  <span className="font-label text-label-md text-light-on-secondary tabular-nums">
                    {formatMillion(totalCostBasis)}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-body text-body-sm text-light-on-secondary/80">
                    Giá trị CP
                  </span>
                  <span className="font-label text-label-md text-light-on-secondary tabular-nums">
                    {formatMillion(totalStockValue)}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-body text-body-sm text-light-on-secondary/80">
                    Tiền ảo còn
                  </span>
                  <span className="font-label text-label-md text-light-on-secondary tabular-nums">
                    {formatMillion(virtualCash)}
                  </span>
                </div>
              </div>
            </section>

            {/* Allocation Bar */}
            <section
              aria-label="Phân bổ danh mục"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3 shadow-sm"
            >
              <h2 className="font-title text-title-md text-light-secondary">Phân bổ theo ngành</h2>
              <div className="w-full h-3 rounded-full overflow-hidden flex gap-0.5 bg-light-surface-container-low">
                <div className="bg-light-primary-container h-full" style={{ width: `${bankPct}%` }} />
                <div className="bg-light-secondary h-full" style={{ width: `${techPct}%` }} />
                <div className="bg-warning h-full" style={{ width: `${consPct}%` }} />
              </div>
              <div className="flex items-center justify-between text-body-sm font-body text-light-on-surface-variant tabular-nums">
                <span>Ngân hàng {bankPct}%</span>
                <span>Công nghệ {techPct}%</span>
                <span>Tiêu dùng {consPct}%</span>
              </div>
            </section>
          </div>

          {/* Holdings List */}
          <section aria-label="Cổ phiếu đang nắm giữ" className="md:col-span-7 flex flex-col gap-2.5">
            <h2 className="font-headline text-headline-md text-light-secondary">Đang nắm giữ</h2>

            {stocks.map((stock) => {
              const pnlPct = ((stock.price - stock.costBasis) / stock.costBasis) * 100;
              const isUp = pnlPct >= 0;
              const badgeCls =
                stock.badgeStyle === 'primary'
                  ? 'bg-light-primary-container/10 text-light-primary-container'
                  : stock.badgeStyle === 'secondary'
                  ? 'bg-light-secondary-container text-light-secondary'
                  : 'bg-light-tertiary-container text-light-on-tertiary-container';

              return (
                <button
                  key={stock.ticker}
                  type="button"
                  onClick={() => navigate('investplay-detail', { ticker: stock.ticker })}
                  className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 flex items-center justify-between gap-3 shadow-sm hover:bg-light-surface-container-low transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-md font-mono text-mono-md ${badgeCls}`}
                    >
                      {stock.ticker}
                    </span>
                    <div className="min-w-0">
                      <p className="font-title text-title-md text-light-secondary">
                        {stock.shares.toLocaleString('vi-VN')} CP {stock.ticker}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums truncate">
                        Giá vốn {stock.costBasis.toLocaleString('vi-VN')} • Hiện tại{' '}
                        {formatShortD(stock.price)}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 font-label text-label-lg tabular-nums ${
                      isUp ? 'text-success' : 'text-light-error'
                    }`}
                  >
                    {isUp ? '+' : ''}
                    {pnlPct.toLocaleString('vi-VN', {
                      minimumFractionDigits: 1,
                      maximumFractionDigits: 1,
                    })}
                    %
                  </span>
                </button>
              );
            })}
          </section>
        </div>
      </main>
    </div>
  );
};
