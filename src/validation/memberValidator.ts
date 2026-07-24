
import type {MemberCreateRequest} from  "@/pages/member/types/member";



export function validateMember(form: MemberCreateRequest) {

    if (!form.nickname.trim()) {

        throw new Error("닉네임을 입력하세요.");

    }

    if (!form.email.trim()) {

        throw new Error("이메일을 입력하세요.");

    }

}