export interface LoginRequest {

    userId: number;
    
    email: string;

    password: string;

}

export interface LoginResponse {

    success: boolean;

    userId: number;

    userName: string;

}

export interface LoginUser {

    userId: number;

    email: string;

    userName: string;

    roleCode: string;

    menuCodes?: string[];

    roleName?: string;

}