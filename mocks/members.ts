import type { Member } from "@/types/member";

// TODO: API 연결 후 삭제
export const MOCK_CURRENT_MEMBER_ID = 1;

export const MOCK_MEMBERS: Member[] = [
  { id: 1, name: "김도윤", generation: 13, email: "doyoon.kim@cotato.kr", joinedAt: "2025.03.02", role: "MASTER" },
  { id: 2, name: "박지호", generation: 14, email: "jiho.park@cotato.kr", joinedAt: "2025.03.05", role: "ADMIN" },
  { id: 3, name: "최하린", generation: 14, email: "harin.choi@cotato.kr", joinedAt: "2025.03.05", role: "ADMIN" },
  { id: 4, name: "김코테", generation: 15, email: "kimcotato@gmail.com", joinedAt: "2026.11.24", role: "MEMBER" },
  { id: 5, name: "이하늘", generation: 15, email: "sky.lee@naver.com", joinedAt: "2026.11.26", role: "MEMBER" },
  { id: 6, name: "박서연", generation: 15, email: "seoyeon.p@gmail.com", joinedAt: "2026.11.28", role: "MEMBER" },
  { id: 7, name: "오세훈", generation: 15, email: "sehoon.o@naver.com", joinedAt: "2026.12.01", role: "MEMBER" },
  // 페이지 이동 확인용 회원 13명
  ...Array.from({ length: 13 }, (_, index): Member => ({
    id: index + 8,
    name: `테스트${index + 8}`,
    generation: 15,
    email: `test${index + 8}@example.com`,
    joinedAt: "2026.12.02",
    role: "MEMBER",
  })),
];
