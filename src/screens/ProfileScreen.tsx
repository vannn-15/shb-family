import React, { useState } from 'react';
import { MaterialIcon, ModalDialog, SafeImage } from '../components/CommonUI';
import { useAppState } from '../context/AppStateContext';
import { IMAGES } from '../data/initialData';

export const ProfileScreen: React.FC = () => {
  const { navigate, appleHealthConnected, toggleAppleHealth, resetDemoData } = useAppState();
  const [infoModal, setInfoModal] = useState<{
    title: string;
    body: string;
    icon: string;
  } | null>(null);
  const [notifAlerts, setNotifAlerts] = useState(true);
  const [biometricOn, setBiometricOn] = useState(true);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);

  return (
    <div className="flex flex-col flex-1">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant px-4 md:px-6 py-3 flex items-center justify-between gap-3">
        <h1 className="font-headline text-headline-md text-light-secondary">Cá nhân &amp; Cài đặt</h1>
        <span className="px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
          Đã xác thực
        </span>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 md:px-6 pt-4 pb-6 flex flex-col gap-5 max-w-3xl">
        {/* Profile Card */}
        <section
          aria-label="Hồ sơ cá nhân"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex items-center gap-3.5 shadow-sm"
        >
          <SafeImage
            src={IMAGES.minhAnh}
            alt="Minh Anh"
            fallbackText="MA"
            className="w-14 h-14 rounded-full object-cover border-2 border-light-primary-container shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h2 className="font-headline text-headline-md text-light-secondary">Nguyễn Minh Anh</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              0912 345 678 • Chủ gia đình
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setInfoModal({
                title: 'Thông tin hồ sơ',
                icon: 'badge',
                body: 'Hồ sơ định danh eKYC đã được đồng bộ trực tiếp từ ứng dụng SHB SAHA. Mọi thay đổi số điện thoại hoặc CCCD được thực hiện tại quầy giao dịch SHB hoặc mục Tài khoản trên SHB SAHA.',
              })
            }
            aria-label="Xem thông tin hồ sơ"
            className="p-2 rounded-full hover:bg-light-surface-container-low text-light-outline transition-colors shrink-0"
          >
            <MaterialIcon name="edit" />
          </button>
        </section>

        {/* Linked Accounts & Health Data */}
        <section aria-label="Liên kết tài khoản và sức khỏe" className="flex flex-col gap-2.5">
          <h2 className="font-label text-label-lg text-light-on-surface-variant">
            Liên kết &amp; Dữ liệu
          </h2>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg divide-y divide-light-outline-variant shadow-sm">
            {/* Linked SHB Account */}
            <div className="p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-primary-container text-light-on-primary-container font-headline text-label-sm">
                  SHB
                </span>
                <div>
                  <p className="font-label text-label-lg text-light-on-surface">
                    Tài khoản thanh toán SHB
                  </p>
                  <p className="font-mono text-mono-md text-light-on-surface-variant">
                    •••• 6889 • Đã liên kết
                  </p>
                </div>
              </div>
              <MaterialIcon name="verified" className="text-success text-title-md shrink-0" />
            </div>

            {/* Health Platform Permission Management */}
            <div className="p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-tertiary-container text-light-on-tertiary-container">
                  <MaterialIcon name="favorite" className="text-title-md" />
                </span>
                <div>
                  <p className="font-label text-label-lg text-light-on-surface">Apple Health</p>
                  <p
                    className={`font-body text-body-sm ${
                      appleHealthConnected ? 'text-success' : 'text-light-error'
                    }`}
                  >
                    {appleHealthConnected ? 'Đang cấp quyền đếm bước' : 'Đã thu hồi quyền truy cập'}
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
                {appleHealthConnected ? 'Thu hồi quyền' : 'Cấp quyền lại'}
              </button>
            </div>
          </div>
        </section>

        {/* Settings List */}
        <section aria-label="Cài đặt chung" className="flex flex-col gap-2.5">
          <h2 className="font-label text-label-lg text-light-on-surface-variant">
            Cài đặt &amp; Bảo mật
          </h2>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg divide-y divide-light-outline-variant shadow-sm">
            <button
              type="button"
              onClick={() => navigate('family-members')}
              className="w-full p-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container-low text-left transition-colors"
            >
              <div className="flex items-center gap-3">
                <MaterialIcon name="admin_panel_settings" className="text-light-secondary text-title-md" />
                <span className="font-body text-body-md text-light-on-surface">
                  Quyền hạn thành viên gia đình
                </span>
              </div>
              <MaterialIcon name="chevron_right" className="text-light-outline" />
            </button>

            <button
              type="button"
              onClick={() => setSettingsModalOpen(true)}
              className="w-full p-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container-low text-left transition-colors"
            >
              <div className="flex items-center gap-3">
                <MaterialIcon name="notifications" className="text-light-secondary text-title-md" />
                <span className="font-body text-body-md text-light-on-surface">
                  Cài đặt thông báo
                </span>
              </div>
              <MaterialIcon name="chevron_right" className="text-light-outline" />
            </button>

            <button
              type="button"
              onClick={() => setSettingsModalOpen(true)}
              className="w-full p-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container-low text-left transition-colors"
            >
              <div className="flex items-center gap-3">
                <MaterialIcon name="shield_lock" className="text-light-secondary text-title-md" />
                <span className="font-body text-body-md text-light-on-surface">
                  Quyền riêng tư &amp; Sinh trắc học
                </span>
              </div>
              <MaterialIcon name="chevron_right" className="text-light-outline" />
            </button>

            <button
              type="button"
              onClick={() =>
                setInfoModal({
                  title: 'Trung tâm hỗ trợ SHB',
                  icon: 'help',
                  body: 'Tổng đài hỗ trợ khách hàng 24/7: 1800 5888 56 (miễn phí). Bạn có thể tra cứu hướng dẫn sử dụng SHB Family, Step2Cash và InvestPlay bất kỳ lúc nào.',
                })
              }
              className="w-full p-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container-low text-left transition-colors"
            >
              <div className="flex items-center gap-3">
                <MaterialIcon name="help" className="text-light-secondary text-title-md" />
                <span className="font-body text-body-md text-light-on-surface">
                  Trung tâm hỗ trợ SHB
                </span>
              </div>
              <MaterialIcon name="chevron_right" className="text-light-outline" />
            </button>

            <button
              type="button"
              onClick={() =>
                setInfoModal({
                  title: 'Điều khoản sử dụng',
                  icon: 'description',
                  body: 'SHB Family kết hợp quản lý tài chính gia đình với các tính năng trải nghiệm sức khỏe (Step2Cash) và giáo dục tài chính mô phỏng bằng tiền ảo (InvestPlay). Mọi dữ liệu mô phỏng không cấu thành tư vấn đầu tư.',
                })
              }
              className="w-full p-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container-low text-left transition-colors"
            >
              <div className="flex items-center gap-3">
                <MaterialIcon name="description" className="text-light-secondary text-title-md" />
                <span className="font-body text-body-md text-light-on-surface">
                  Điều khoản sử dụng
                </span>
              </div>
              <MaterialIcon name="chevron_right" className="text-light-outline" />
            </button>
          </div>
        </section>

        {/* SHB SAHA Session Notice */}
        <section className="rounded-lg p-3.5 bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <MaterialIcon name="link" className="text-light-secondary text-title-md shrink-0" />
            <div>
              <p className="font-label text-label-md text-light-secondary">
                Tích hợp trực tiếp SHB SAHA
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Phiên đăng nhập kế thừa từ SHB SAHA
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="shrink-0 px-3 py-1.5 rounded-md bg-light-secondary text-light-on-secondary font-label text-label-sm"
          >
            Trang chủ
          </button>
        </section>
      </main>

      {/* Info Modal */}
      <ModalDialog
        open={infoModal !== null}
        onClose={() => setInfoModal(null)}
        title={infoModal?.title ?? ''}
        icon={infoModal?.icon}
      >
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          {infoModal?.body}
        </p>
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={() => setInfoModal(null)}
            className="px-4 py-2 rounded-md bg-light-secondary text-light-on-secondary font-label text-label-md"
          >
            Đã hiểu
          </button>
        </div>
      </ModalDialog>

      {/* Notification & Security Toggles Modal */}
      <ModalDialog
        open={settingsModalOpen}
        onClose={() => setSettingsModalOpen(false)}
        title="Thông báo & Sinh trắc học"
        icon="shield_lock"
      >
        <div className="flex flex-col gap-3">
          <label className="p-3 rounded-lg bg-light-surface-container-low flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <p className="font-label text-label-md text-light-secondary">
                Cảnh báo hạn mức ngân sách
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Thông báo khi danh mục đạt 85% hạn mức
              </p>
            </div>
            <input
              type="checkbox"
              checked={notifAlerts}
              onChange={(e) => setNotifAlerts(e.target.checked)}
              className="w-5 h-5 rounded text-light-primary-container focus:ring-light-primary-container"
            />
          </label>
          <label className="p-3 rounded-lg bg-light-surface-container-low flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <p className="font-label text-label-md text-light-secondary">
                Xác thực Face ID / Vân tay
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Áp dụng cho chuyển tiền &amp; thay đổi hạn mức
              </p>
            </div>
            <input
              type="checkbox"
              checked={biometricOn}
              onChange={(e) => setBiometricOn(e.target.checked)}
              className="w-5 h-5 rounded text-light-primary-container focus:ring-light-primary-container"
            />
          </label>
          <div className="pt-2 border-t border-light-outline-variant flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                setSettingsModalOpen(false);
              }}
              className="font-label text-label-md text-light-error hover:underline"
            >
              Khôi phục dữ liệu mặc định
            </button>
            <button
              type="button"
              onClick={() => setSettingsModalOpen(false)}
              className="px-4 py-2 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
            >
              Lưu
            </button>
          </div>
        </div>
      </ModalDialog>
    </div>
  );
};
