import { createMember } from "./memberService.mjs";

const member = createMember('nice');
console.log(`생성된 회원은 ${member.name} timeStamp: ${member.id} `);

/**
 출력결과 예측
// -> 생성된 회원은 { id: 1234234, name: 'nice' }
*/