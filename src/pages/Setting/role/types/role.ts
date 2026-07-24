export type RoleMode = "list" | "create" | "detail";

export interface Role {

    id: number;

    roleCode: string;

    roleName?:string;

    description: string;

    menuCodes: string[];

    isActive: boolean;

    createdAt: string;

}

export interface RoleFormState {

    roleCode: string;

    description: string;

    menuCodes: string[];

    isActive: boolean;

}

export interface RoleSearchRequest {

    keyword: string;

    page: number;

    size: number;

}

export interface RoleListResponse {

    list: Role[];

    total: number;

}