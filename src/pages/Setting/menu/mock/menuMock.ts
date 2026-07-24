import type { Menu } from "../types/menu";

export const menuMock: Menu[] = [

    {

        id:1,

        menuCode:"DASHBOARD",

        menuName:"대시보드",

        path:"/",

        icon:"LayoutDashboard",

        sort:1,

        isActive:true

    },

    {

        id:2,

        menuCode:"MEMBER",

        menuName:"회원관리",

        path:"/member",

        icon:"Users",

        sort:2,

        isActive:true

    },

    {

        id:3,

        menuCode:"NOTICE",

        menuName:"공지관리",

        path:"/notice",

        icon:"Bell",

        sort:3,

        isActive:true

    },

    {

        id:4,

        menuCode:"ROLE",

        menuName:"권한관리",

        path:"/role",

        icon:"Shield",

        sort:4,

        isActive:true

    },

    {

        id:5,

        menuCode:"MENU",

        menuName:"메뉴관리",

        path:"/menu",

        icon:"Menu",

        sort:5,

        isActive:true

    }

];