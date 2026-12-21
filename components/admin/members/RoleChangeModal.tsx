"use client";

import { useEffect, useRef } from "react";

import { type EditableRole, type PendingChange, ROLE_LABELS } from "@/types/member";

const ROLE_CHANGE_NOTICES: Record<EditableRole, string> = {
  ADMIN: "운영진은 어드민 페이지에 접근할 수 있습니다.",
  MEMBER: "일반 회원은 어드민 페이지에 접근할 수 없습니다.",
};

// 모달 문구에서 바뀔 권한을 부르는 이름
const NEXT_ROLE_LABELS: Record<EditableRole, string> = {
  ADMIN: "운영진",
  MEMBER: "일반 회원",
};

const BUTTON_STYLE = "h-13.5 flex-1 rounded-[0.625rem] text-base font-semibold";

interface RoleChangeModalProps {
  pendingChange: PendingChange;
  onCancel: () => void;
  onConfirm: () => void;
}

export const RoleChangeModal = ({
  pendingChange,
  onCancel,
  onConfirm,
}: RoleChangeModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { member, nextRole } = pendingChange;

  const memberTitle = member.role === "MEMBER" ? "일반 회원" : ROLE_LABELS[member.role];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  // 닫으면서 원래 누르던 드롭다운으로 포커스를 돌려줌
  const handleCancel = () => {
    dialogRef.current?.close();
    onCancel();
  };

  const handleConfirm = () => {
    dialogRef.current?.close();
    onConfirm();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="role-change-title"
      onCancel={handleCancel}
      className="m-auto w-130 max-w-[calc(100%-2rem)] rounded-2xl bg-gray-00 p-8 shadow-[0_0.75rem_2.5rem_#00000029] backdrop:bg-gray-70/50"
    >
      <h2 id="role-change-title" className="text-[1.375rem] leading-[1.45] font-bold tracking-normal text-gray-70">
        권한을 변경할까요?
      </h2>

      <div className="mt-4 flex flex-col gap-1.5 rounded-[0.625rem] bg-gray-05 p-4 text-sm text-gray-50">
        <p>
          {memberTitle} {member.name}의 권한을 {ROLE_LABELS[member.role]} →{" "}
          {NEXT_ROLE_LABELS[nextRole]}으로 변경합니다.
        </p>
        <p>{ROLE_CHANGE_NOTICES[nextRole]}</p>
      </div>

      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={handleCancel}
          className={`${BUTTON_STYLE} border border-gray-20 text-gray-60 hover:bg-gray-05`}
        >
          취소
        </button>
        <button
          type="button"
          onClick={handleConfirm}
          className={`${BUTTON_STYLE} bg-primary-60 text-gray-00 hover:bg-primary-50`}
        >
          변경
        </button>
      </div>
    </dialog>
  );
};
