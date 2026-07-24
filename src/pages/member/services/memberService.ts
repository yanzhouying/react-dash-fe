import { memberMock  } from "../mock/memberMock";
import type { MemberSearchRequest,MemberListResponse,MemberCreateRequest ,Member} from "../types/member";
import { generatePassword } from "../../../utils/password";
import {sendWelcomeMail} from "./mailService";


//인증된 멤버
export const findMemberByLogin = async (

    email: string,

    password: string

): Promise<Member> => {

   
    const member = memberMock.find(

        x =>

            x.email === email &&

            x.password === password &&

            x.isActive

    );

    if (!member) {

        throw new Error("아이디 또는 비밀번호가 올바르지 않습니다.");

    }

    return member;

};

export const getMembers = async(search: MemberSearchRequest): Promise<MemberListResponse> =>{
   
// 1. 검색
        const filtered  = memberMock.filter(member => {

            switch (search.searchType) {

                case "nickname":
                    return member.nickname
                        .toLowerCase()
                        .includes(search.keyword.toLowerCase());

                case "email":
                    return member.email
                        .toLowerCase()
                        .includes(search.keyword.toLowerCase());

                case "roleCode":
                    return member.roleCode
                        .toLowerCase()
                        .includes(search.keyword.toLowerCase());

                default:
                    return true;

            }

        });
         // 2. 전체 개수
    const total = filtered.length;
    // 3. 페이지 계산
    const start = (search.page - 1) * search.size;
    const end = start + search.size;
    // 4. 현재 페이지 데이터
    const list = filtered.slice(start,end);

    // REST API처럼 동작하도록 Promise 반환
    //await axios.get(...)
   return Promise.resolve({
        list,
        total
    });

}



export const createMember = async ( request: MemberCreateRequest): Promise<void>  => {
const password = generatePassword();

    const member: Member= {

        userId: Date.now(),

        nickname: request.nickname,

        email: request.email,

        roleCode: request.roleCode,

        createdAt: new Date().toISOString(),

        isActive: request.isActive,

        photoUrl: request.photoUrl,

        password,

        passwordChanged: false

    };

    memberMock.unshift(member);

    localStorage.setItem(
        "members",
        JSON.stringify(memberMock)
    );



   sendWelcomeMail(
    member.email,
    password
);
};


export const updateMember = async (
    request: Member
): Promise<void> => {

    const index = memberMock.findIndex(
        member => member.userId === request.userId
    );

    if (index === -1) {

        throw new Error("회원을 찾을 수 없습니다.");

    }

    memberMock[index] = {

        ...memberMock[index],

        nickname: request.nickname,

        email: request.email,

        roleCode: request.roleCode,

        isActive: request.isActive,

        photoUrl: request.photoUrl

    };

    localStorage.setItem(
        "members",
        JSON.stringify(memberMock)
    );

    return Promise.resolve();

};

export const deleteMember = async (
    id: number
): Promise<void> => {

    const index = memberMock.findIndex(
        member => member.userId === id
    );

    if (index === -1) {

        throw new Error("회원을 찾을 수 없습니다.");

    }

    memberMock.splice(index, 1);

    localStorage.setItem(
        "members",
        JSON.stringify(memberMock)
    );

    return Promise.resolve();

};

//비밀번호초기화
export const resetPassword = async (
    id: number
): Promise<void> => {

    const member = memberMock.find(
        member => member.userId === id
    );

    if (!member) {

        throw new Error("회원을 찾을 수 없습니다.");

    }

    const password = generatePassword();

    member.password = password;

    member.passwordChanged = false;

    localStorage.setItem(
        "members",
        JSON.stringify(memberMock)
    );

    sendWelcomeMail(
        member.email,
        password
    );

};

//사용여부
export const updateMemberActive = async (
    id: number,
    isActive: boolean
): Promise<void> => {

    const member = memberMock.find(
        member => member.userId === id
    );

    if (!member) {

        throw new Error("회원을 찾을 수 없습니다.");

    }

    member.isActive = isActive;

    localStorage.setItem(
        "members",
        JSON.stringify(memberMock)
    );

};