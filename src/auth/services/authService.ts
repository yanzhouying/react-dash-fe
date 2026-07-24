


//axios.post("/auth/login")
import type {LoginUser} from "../types/auth";

import * as memberService from "@/pages/member/services/memberService";
import * as roleService from "@/pages/Setting/role/services/roleService";

export const login = async (

    email: string,

    password: string

): Promise<LoginUser> => {

    //로그인한 회원정보1건 가져온다.
    const member = await memberService.findMemberByLogin(email,password);


    if (!member) {

        throw new Error(

            "아이디 또는 비밀번호가 올바르지 않습니다."

        );

    }
    //로그인한 회원에 메뉴권한코드들을 가져온다.
    const role = await roleService.getRoleByCode(member.roleCode);


     const loginUser: LoginUser = {

        userId: member.userId,
        email: member.email,

        userName: member.nickname,

        roleCode: member.roleCode,

        roleName: member.roleName,

        menuCodes:role?.menuCodes

    };


   
    console.log(role?.menuCodes);
     return loginUser;

};




export const logout = async () => {

    // TODO : POST /api/logout

};