


// list.filter(notice=>{

//     switch(search.searchType){

//         case "title":

//             return notice.title.includes(search.keyword);

//         case "content":

//             return notice.content.includes(search.keyword);

//         case "writer":

//             return notice.writerName.includes(search.keyword);

//         case "titleContent":

//             return notice.title.includes(search.keyword)

//                 ||

//                 notice.content.includes(search.keyword);

//     }

// });


import type { Notice } from "../types/notice";

export const noticeMock: Notice[] =

    Array.from(

        { length: 100 },

        (_, index) => {

            const id = index + 1;

            return {

                id,

                title: `공지사항 ${id}`,

                content: `${id}번째 공지 내용입니다.`,

                writer: "admin@test.com",

                writerName: "관리자",

                roleCode: "ADMIN",

                createdAt: `2026-07-${String(
                    (id % 28) + 1
                ).padStart(2, "0")}`,

                updatedAt: "",

                isNotice: id < 5,

                isActive: true,

                viewCount:

                    Math.floor(

                        Math.random() * 100

                    )

            };

        }

    );

    