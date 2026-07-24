import type { Role } from "../types/role";



export const roleMock: Role[] = [

    {

        id: 1,

        roleCode: "ADMIN",

        description: "시스템 관리자",

        menuCodes: [

            "dashboard",

            "chart",

            "member",

            "role"

        ],

        isActive: true,

        createdAt: "2026-07-15"

    },
    {

        id: 1,

        roleCode: "MNGR",

        description: "매니져",

        menuCodes: [

            "dashboard",

            "notice",

            "chart",

            "member",

            "role"

        ],

        isActive: true,

        createdAt: "2026-07-15"

    },

    {

        id: 2,

        roleCode: "USER",

        description: "기본 권한",

        menuCodes: [

            "dashboard",

            "notice",

            "chart",

        ],

        isActive: true,

        createdAt: "2026-07-15"

    }

];