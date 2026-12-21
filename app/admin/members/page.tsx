import { MemberManagement } from "@/components/admin/members/MemberManagement";
import { MOCK_CURRENT_MEMBER_ID, MOCK_MEMBERS } from "@/mocks/members";

const MembersPage = () => {
  // TODO: 회원 목록, 내 정보 API 연결
  return (
    <MemberManagement
      initialMembers={MOCK_MEMBERS}
      currentMemberId={MOCK_CURRENT_MEMBER_ID}
    />
  );
};

export default MembersPage;
