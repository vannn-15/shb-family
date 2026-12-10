import React, { useState } from 'react';
import { ContextualHeader, MaterialIcon, ModalDialog, SafeImage } from '../components/CommonUI';
import { formatShortD, useAppState } from '../context/AppStateContext';

export const FamilyMembersScreen: React.FC = () => {
  const { members, updateMemberAllowance, removeMember, inviteMember } = useAppState();
  const [confirmState, setConfirmState] = useState<{
    type: 'remove' | 'allowance';
    memberId: string;
    message: string;
  } | null>(null);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteName, setInviteName] = useState('');
  const [inviteAge, setInviteAge] = useState('12');

  const parents = members.filter((m) => m.role !== 'Con');
  const children = members.filter((m) => m.role === 'Con');

  const handleConfirm = () => {
    if (!confirmState) return;
    if (confirmState.type === 'remove') {
      removeMember(confirmState.memberId);
    } else if (confirmState.type === 'allowance') {
      const target = members.find((m) => m.id === confirmState.memberId);
      const nextLimit = target?.allowanceLimit === 1000000 ? 1200000 : 1000000;
      updateMemberAllowance(confirmState.memberId, nextLimit);
    }
    setConfirmState(null);
  };

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim()) return;
    inviteMember(inviteName, 'Con', parseInt(inviteAge || '10', 10));
    setInviteName('');
    setInviteOpen(false);
  };

  return (
    <div className="flex flex-col flex-1">
      <ContextualHeader
        title="Thành viên & Tiêu vặt"
        backTo="family-finance"
        backLabel="Quay lại Tài chính gia đình"
        rightSlot={
          <button
            type="button"
            onClick={() => setInviteOpen(true)}
            className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md hover:bg-light-primary transition-colors"
          >
            <MaterialIcon name="person_add" className="text-body-md" />
            <span>Mời</span>
          </button>
        }
      />

      <main className="flex-1 px-4 md:px-6 pt-4 pb-6 flex flex-col gap-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          {/* Parents Section */}
          <section aria-label="Phụ huynh" className="flex flex-col gap-2.5">
            <h2 className="font-label text-label-lg text-light-on-surface-variant">
              Phụ huynh &amp; Chủ gia đình
            </h2>

            {parents.map((p) => (
              <article
                key={p.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 flex items-center justify-between gap-3 shadow-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {p.avatarUrl ? (
                    <SafeImage
                      src={p.avatarUrl}
                      alt={p.name}
                      fallbackText={p.name.slice(0, 2).toUpperCase()}
                      className={`w-11 h-11 rounded-full object-cover shrink-0 ${
                        p.role === 'Chủ gia đình'
                          ? 'border-2 border-light-primary-container'
                          : 'border border-light-outline-variant'
                      }`}
                    />
                  ) : (
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-secondary-container text-light-secondary font-headline text-title-md shrink-0">
                      {p.initials}
                    </span>
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-title text-title-md text-light-secondary">{p.name}</p>
                      <span
                        className={`px-2 py-0.5 rounded-full font-label text-label-sm ${
                          p.role === 'Chủ gia đình'
                            ? 'bg-light-primary-container/10 text-light-primary-container'
                            : 'bg-light-secondary-container text-light-secondary'
                        }`}
                      >
                        {p.role}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      Đã chi tháng 12: {formatShortD(p.monthlySpent ?? 0)}
                    </p>
                  </div>
                </div>
                <MaterialIcon
                  name={p.role === 'Chủ gia đình' ? 'verified_user' : 'chevron_right'}
                  className="text-light-outline shrink-0"
                />
              </article>
            ))}
          </section>

          {/* Children & Allowance Section */}
          <section aria-label="Con cái và tiền tiêu vặt" className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-label text-label-lg text-light-on-surface-variant">
                Con cái &amp; Tiền tiêu vặt
              </h2>
              <span className="font-body text-body-sm text-light-on-surface-variant">Tháng 12</span>
            </div>

            {children.map((child) => {
              if (child.allowanceLimit !== undefined) {
                const used = child.allowanceUsed ?? 0;
                const remaining = Math.max(0, child.allowanceLimit - used);
                const pct = Math.min(100, (used / child.allowanceLimit) * 100);
                return (
                  <article
                    key={child.id}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        {child.avatarUrl ? (
                          <SafeImage
                            src={child.avatarUrl}
                            alt={child.name}
                            fallbackText={child.name.slice(0, 2).toUpperCase()}
                            className="w-11 h-11 rounded-full object-cover border border-light-outline-variant shrink-0"
                          />
                        ) : (
                          <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-secondary-container text-light-secondary font-headline text-title-md shrink-0">
                            {child.initials ?? child.name.slice(0, 2).toUpperCase()}
                          </span>
                        )}
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-title text-title-md text-light-secondary">
                              {child.name} {child.age ? `(${child.age} tuổi)` : ''}
                            </h3>
                            <span className="px-2 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
                              Con
                            </span>
                          </div>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            Tiền tiêu vặt tháng 12
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 p-3 rounded-md bg-light-surface-container-low">
                      <div className="flex flex-col">
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          Được cấp
                        </span>
                        <span className="font-label text-label-md text-light-secondary tabular-nums">
                          {formatShortD(child.allowanceLimit)}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          Đã dùng
                        </span>
                        <span className="font-label text-label-md text-light-error tabular-nums">
                          {formatShortD(used)}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          Còn lại
                        </span>
                        <span className="font-label text-label-md text-success tabular-nums">
                          {formatShortD(remaining)}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <div className="w-full h-2 rounded-full bg-light-surface-container-low overflow-hidden">
                        <div
                          className="h-full rounded-full bg-light-secondary transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      {child.personalGoal && (
                        <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                          Mục tiêu tiết kiệm riêng: {child.personalGoal.title} (
                          {child.personalGoal.saved.toLocaleString('vi-VN')} /{' '}
                          {formatShortD(child.personalGoal.target)})
                        </span>
                      )}
                    </div>

                    <footer className="flex items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmState({
                            type: 'remove',
                            memberId: child.id,
                            message: `Xóa thành viên ${child.name} khỏi nhóm gia đình?`,
                          })
                        }
                        className="px-3 py-2 rounded-md border border-light-outline-variant text-light-error font-label text-label-md hover:bg-light-error-container/30 transition-colors"
                      >
                        Xóa
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmState({
                            type: 'allowance',
                            memberId: child.id,
                            message: `Điều chỉnh hạn mức tiêu vặt tháng 12 lên ${
                              child.allowanceLimit === 1000000 ? '1.200.000' : '1.000.000'
                            } VNĐ cho ${child.name}?`,
                          })
                        }
                        className="px-3.5 py-2 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-md hover:bg-light-surface-container-high transition-colors"
                      >
                        Đổi hạn mức
                      </button>
                    </footer>
                  </article>
                );
              }

              const weeklyUsed = child.weeklyAllowance?.used ?? 0;
              const weeklyLimit = child.weeklyAllowance?.limit ?? 200000;
              const weeklyPct = Math.min(100, (weeklyUsed / weeklyLimit) * 100);

              return (
                <article
                  key={child.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-secondary-container text-light-secondary font-headline text-title-md shrink-0">
                        {child.initials}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-title text-title-md text-light-secondary">
                            {child.name} {child.age ? `(${child.age} tuổi)` : ''}
                          </h3>
                          <span className="px-2 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
                            Con
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                          Tiêu vặt theo tuần: {weeklyUsed.toLocaleString('vi-VN')} /{' '}
                          {formatShortD(weeklyLimit)}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="w-full h-2 rounded-full bg-light-surface-container-low overflow-hidden">
                    <div
                      className="h-full rounded-full bg-success transition-all duration-300"
                      style={{ width: `${weeklyPct}%` }}
                    />
                  </div>
                </article>
              );
            })}
          </section>
        </div>
      </main>

      {/* Confirmation Modal */}
      <ModalDialog
        open={confirmState !== null}
        onClose={() => setConfirmState(null)}
        title="Xác nhận thao tác"
        icon="warning"
        iconClassName="text-warning"
      >
        <p className="font-body text-body-md text-light-on-surface-variant">
          {confirmState?.message}
        </p>
        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={() => setConfirmState(null)}
            className="px-4 py-2 rounded-md bg-light-surface-container-low text-light-secondary font-label text-label-md"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="px-4 py-2 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
          >
            Xác nhận
          </button>
        </div>
      </ModalDialog>

      {/* Invite Modal */}
      <ModalDialog
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Thêm thành viên mới"
        icon="person_add"
      >
        <form onSubmit={handleInviteSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="font-label text-label-md text-light-secondary">Họ tên</label>
            <input
              type="text"
              required
              placeholder="Ví dụ: Khánh Linh"
              value={inviteName}
              onChange={(e) => setInviteName(e.target.value)}
              className="w-full px-3 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-label text-label-md text-light-secondary">Tuổi</label>
            <input
              type="number"
              min="5"
              max="22"
              value={inviteAge}
              onChange={(e) => setInviteAge(e.target.value)}
              className="w-full px-3 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface tabular-nums"
            />
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setInviteOpen(false)}
              className="px-4 py-2 rounded-md bg-light-surface-container-low text-light-secondary font-label text-label-md"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
            >
              Thêm thành viên
            </button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
};
