import type { LucideIcon } from "lucide-react";


export interface MenuItem {

    code: string;

    icon: LucideIcon;

    title: string;

    shortTitle: string;

    path: string;

    children?: MenuItem[];

}