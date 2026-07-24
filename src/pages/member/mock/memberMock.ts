import type { Member } from "../types/member";



export const memberMock: Member[] = Array.from(
  { length: 150 },
  (_, index) => {

    const id = index + 1;

    return {
      userId:id,

      nickname:
        `사용자${id}`,

      email:
        `usr${id}`,

      roleCode:
        id % 3 === 0
        ? "MNGR"
        : id % 5 === 0
        ? "ADMIN"
        : "USER",

      createdAt:
        `2026-07-${String(
          10 - Math.floor(id / 10)
        ).padStart(2, "0")}`,

      isActive:
        id % 4 !== 0,

      password:
        "1",

      passwordChanged:
        false,
    };
  }
);

export const roleOptions = [

    {
        value: "ADMIN",
        label: "관리자"
    },
    {
        value: "USER",
        label: "일반 사용자"
    },
    {
        value: "MNGR",
        label: "매니저"
    }

];


// export const memberMock : Member[] = [

//     {
//         id: 1,
//         nickname: "홍길동",
//         email: "hong@test.com",
//         author: "관리자",
//         createdAt: "2026-07-10",
//         isActive: true,
//         password:"1", 
//         passwordChanged:false
//     },

//     {
//         id: 2,
//         nickname: "김철수",
//         email: "kim@test.com",
//         author: "관리자",
//         createdAt: "2026-07-09",
//         isActive: false,
//          password:"1", 
//         passwordChanged:false
//     },

//     {
//         id: 3,
//         nickname: "이영희",
//         email: "lee@test.com",
//         author: "관리자",
//         createdAt: "2026-07-08",
//         isActive: true,
//          password:"1", 
//         passwordChanged:false
//     }

// ];