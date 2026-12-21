import type { ChangeEvent } from "react";

import { cn } from "@/lib/utils";
import { type EditableRole, type Member, ROLE_LABELS } from "@/types/member";

interface MemberTableProps {
  members: Member[];
  currentMemberId: number;
  selectedMemberId?: number;
  onRoleSelect: (member: Member, nextRole: EditableRole) => void;
}

// TODO: 공통 표, 드롭다운 컴포넌트로 교체
export const MemberTable = ({
  members,
  currentMemberId,
  selectedMemberId,
  onRoleSelect,
}: MemberTableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[58rem] table-fixed text-left text-sm">
        <thead>
          <tr>
            <th className="w-55 px-5 py-3">이름</th>
            <th className="w-30 px-5 py-3">기수</th>
            <th className="px-5 py-3">이메일</th>
            <th className="w-50 px-5 py-3">가입일</th>
            <th className="w-45 px-5 py-3">권한</th>
          </tr>
        </thead>
        <tbody>
          {members.length === 0 && (
            <tr>
              <td colSpan={5} className="px-5 py-3 text-center">
                조건에 맞는 회원이 없어요.
              </td>
            </tr>
          )}

          {members.map((member) => {
            const isMe = member.id === currentMemberId;
            const canChangeRole = member.role !== "MASTER" && !isMe;

            const handleRoleChange = (event: ChangeEvent<HTMLSelectElement>) => {
              onRoleSelect(member, event.target.value as EditableRole);
            };

            return (
              <tr
                key={member.id}
                className={cn(member.id === selectedMemberId && "bg-primary-10")}
              >
                <td className="truncate px-5 py-3 font-semibold">
                  {member.name}
                  {isMe && (
                    <span className="ml-2 text-xs font-normal text-gray-40">(나)</span>
                  )}
                </td>
                <td className="px-5 py-3">{member.generation}기</td>
                <td className="truncate px-5 py-3">{member.email}</td>
                <td className="px-5 py-3">{member.joinedAt}</td>
                <td className="px-5 py-3">
                  {canChangeRole ? (
                    <select
                      aria-label={`${member.name} 권한`}
                      value={member.role}
                      onChange={handleRoleChange}
                    >
                      <option value="MEMBER">{ROLE_LABELS.MEMBER}</option>
                      <option value="ADMIN">{ROLE_LABELS.ADMIN}</option>
                    </select>
                  ) : (
                    ROLE_LABELS[member.role]
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
