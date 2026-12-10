import React, { useState } from 'react';
import { formatVND, useAppState } from '../context/AppStateContext';
import { IMAGES } from '../data/initialData';
import { NavTab, ScreenId } from '../types';

export const MaterialIcon: React.FC<{
  name: string;
  filled?: boolean;
  className?: string;
}> = ({ name, filled = false, className = '' }) => (
  <span
    className={`material-symbols-outlined ${filled ? 'material-symbols-filled' : ''} ${className}`}
    aria-hidden="true"
  >
    {name}
  </span>
);

export const SafeImage: React.FC<{
  src: string;
  alt: string;
  fallbackText?: string;
  fallbackIcon?: string;
  className?: string;
}> = ({ src, alt, fallbackText, fallbackIcon = 'person', className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <span
        role="img"
        aria-label={alt}
        className={`inline-flex items-center justify-center bg-light-secondary-container text-light-secondary font-headline font-semibold ${className}`}
      >
        {fallbackText ? (
          <span className="text-label-md">{fallbackText}</span>
        ) : (
          <MaterialIcon name={fallbackIcon} className="text-title-md" />
        )}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const ModalDialog: React.FC<{
  open: boolean;
  onClose: () => void;
  title: string;
  icon?: string;
  iconClassName?: string;
  children: React.ReactNode;
}> = ({ open, onClose, title, icon, iconClassName = 'text-light-secondary', children }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-light-secondary/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-dialog-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-light-surface-container-lowest rounded-xl p-5 flex flex-col gap-4 shadow-lg border border-light-outline-variant"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            {icon && <MaterialIcon name={icon} className={`text-headline-md ${iconClassName}`} />}
            <h2
              id="modal-dialog-title"
              className="font-headline text-headline-md text-light-secondary"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-light-surface-container-low text-light-on-surface-variant transition-colors"
          >
            <MaterialIcon name="close" className="text-title-md" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export const ContextualHeader: React.FC<{
  title: string;
  subtitle?: string;
  backTo: ScreenId;
  backLabel: string;
  rightSlot?: React.ReactNode;
}> = ({ title, subtitle, backTo, backLabel, rightSlot }) => {
  const { navigate } = useAppState();
  return (
    <header className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant px-4 md:px-6 py-3 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={() => navigate(backTo)}
          aria-label={backLabel}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-secondary hover:bg-light-surface-container-low transition-colors shrink-0"
        >
          <MaterialIcon name="arrow_back" className="text-title-md" />
        </button>
        <div className="min-w-0">
          <h1 className="font-headline text-headline-md text-light-secondary truncate">{title}</h1>
          {subtitle && (
            <span className="font-body text-body-sm text-light-on-surface-variant block truncate">
              {subtitle}
            </span>
          )}
        </div>
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </header>
  );
};

const NAV_ITEMS: { id: NavTab; label: string; icon: string }[] = [
  { id: 'home', label: 'Trang chủ', icon: 'home' },
  { id: 'family-finance', label: 'Gia đình', icon: 'family_restroom' },
  { id: 'step2cash', label: 'Step2Cash', icon: 'directions_walk' },
  { id: 'investplay', label: 'InvestPlay', icon: 'candlestick_chart' },
  { id: 'profile', label: 'Cá nhân', icon: 'person' },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    activeNavTab,
    currentScreen,
    navigate,
    step2Points,
    familyBalance,
    balanceVisible,
    activeProfile,
  } = useAppState();

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 lg:w-72 shrink-0 flex-col justify-between bg-light-surface-container-lowest border-r border-light-outline-variant sticky top-0 h-screen p-5">
        <div className="flex flex-col gap-6">
          {/* Brand */}
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-light-outline-variant">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-2.5 text-left"
            >
              <span className="inline-flex items-center justify-center px-2.5 h-8 rounded-sm bg-light-primary-container text-light-on-primary-container font-headline text-label-md">
                SHB
              </span>
              <div className="flex flex-col">
                <span className="font-headline text-title-md text-light-secondary whitespace-nowrap">
                  SHB Family
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  SHB SAHA
                </span>
              </div>
            </button>
          </div>

          {/* Primary Nav */}
          <nav aria-label="Điều hướng chính" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = activeNavTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-md font-label text-label-lg transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-light-primary-container text-light-on-primary-container'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-secondary'
                  }`}
                >
                  <MaterialIcon name={item.icon} filled={active} className="text-headline-md" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Quick Ecosystem Shortcuts */}
          <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-1.5">
            <span className="px-2 font-label text-label-sm text-light-outline">
              Tiện ích nhanh
            </span>
            <button
              type="button"
              onClick={() => navigate('family-budget')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md font-body text-body-md transition-colors text-left ${
                currentScreen === 'family-budget'
                  ? 'bg-light-secondary-container text-light-secondary font-semibold'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
              }`}
            >
              <MaterialIcon name="account_balance_wallet" className="text-title-md" />
              <span>Ngân sách tháng 12</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('family-goals')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md font-body text-body-md transition-colors text-left ${
                currentScreen === 'family-goals'
                  ? 'bg-light-secondary-container text-light-secondary font-semibold'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
              }`}
            >
              <MaterialIcon name="savings" className="text-title-md" />
              <span>Mục tiêu tiết kiệm</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('rewards-center')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md font-body text-body-md transition-colors text-left ${
                currentScreen === 'rewards-center' || currentScreen === 'badges'
                  ? 'bg-light-secondary-container text-light-secondary font-semibold'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
              }`}
            >
              <MaterialIcon name="redeem" className="text-title-md" />
              <span>Trung tâm Phần thưởng</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('investplay-compare')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md font-body text-body-md transition-colors text-left ${
                currentScreen === 'investplay-compare'
                  ? 'bg-light-secondary-container text-light-secondary font-semibold'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
              }`}
            >
              <MaterialIcon name="compare_arrows" className="text-title-md" />
              <span>So sánh Tiết kiệm</span>
            </button>
          </div>
        </div>

        {/* Desktop Summary Footer */}
        <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-3">
          <div className="p-3 rounded-lg bg-light-surface-container-low flex flex-col gap-1">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              {activeProfile}
            </span>
            <span className="font-title text-title-md text-light-secondary tabular-nums">
              {balanceVisible ? formatVND(familyBalance) : '•••.•••.••• VNĐ'}
            </span>
            <span className="font-label text-label-md text-warning tabular-nums">
              {step2Points.toLocaleString('vi-VN')} Step2Point
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <SafeImage
              src={IMAGES.minhAnh}
              alt="Minh Anh"
              fallbackText="MA"
              className="w-9 h-9 rounded-full object-cover border border-light-primary-container shrink-0"
            />
            <div className="min-w-0">
              <p className="font-label text-label-md text-light-secondary truncate">
                Nguyễn Minh Anh
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                Chủ gia đình
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Viewport */}
      <div className="flex-1 min-w-0 flex flex-col pb-24 md:pb-10">
        <div className="w-full max-w-md md:max-w-4xl lg:max-w-5xl mx-auto flex-1 flex flex-col">
          {children}
        </div>
      </div>

      {/* Fixed Mobile Bottom Navigation (5 items) */}
      <nav
        aria-label="Điều hướng chính trên di động"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-md border-t border-light-outline-variant"
      >
        <div className="max-w-md mx-auto grid grid-cols-5 h-[72px] items-center">
          {NAV_ITEMS.map((item) => {
            const active = activeNavTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-1 min-h-[44px] transition-colors ${
                  active
                    ? 'text-light-primary-container'
                    : 'text-light-on-surface-variant hover:text-light-secondary'
                }`}
              >
                <MaterialIcon name={item.icon} filled={active} className="text-headline-md" />
                <span className="font-label text-label-sm whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
