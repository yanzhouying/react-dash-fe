import {
    House,
    Users,
    ChartColumn,
    Bell,
    Settings
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

 //import type { MenuItem } from "../types/MenuItem";
export interface MenuInfo {

    code: string;

    title: string;

    shortTitle: string;

    path: string;

    icon: LucideIcon;
}
export const menus: MenuInfo[] = [

    {

        code: "dashboard",

        icon: House,

        shortTitle: "대시",

        title: "대시보드",

        path: "/"

    },

    {

        code: "member",

        icon: Users,

        shortTitle: "회원",

        title: "회원관리",

        path: "/member"

    },

    {

        code: "chart",

        icon: ChartColumn,

        shortTitle: "통계",

        title: "통계관리",

        path: "/chart"

    },

    {

        code: "notice",

        icon: Bell,

        shortTitle: "공지",

        title: "공지사항",

        path: "/notice"

    },

    {
        code:"role",

        icon: Settings,

        shortTitle:"권한",

        title: "권한설정",

        path:"/role"
    }

];