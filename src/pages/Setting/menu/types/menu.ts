export interface Menu {

    id:number;

    menuCode:string;

    menuName:string;

    parentId?:number;

    path:string;

    icon:string;

    sort:number;

    isActive:boolean;

}