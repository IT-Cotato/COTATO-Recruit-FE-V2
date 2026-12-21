export type MemberRole = "MASTER" | "ADMIN" | "MEMBER";

// 드롭다운에서 고를 수 있는 권한 (마스터는 고를 수 없음)
export type EditableRole = Exclude<MemberRole, "MASTER">;

export interface Member {
  id: number;
  name: string;
  generation: number; // 기수
  email: string;
  joinedAt: string;
  role: MemberRole;
}

// 모달에서 확정하기 전까지 담아두는 변경 내용
export interface PendingChange {
  member: Member;
  nextRole: EditableRole;
}

export const ROLE_LABELS: Record<MemberRole, string> = {
  MASTER: "마스터",
  ADMIN: "운영진",
  MEMBER: "일반",
};
