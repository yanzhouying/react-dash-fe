import { roleMock } from "../mock/roleMock";

import type {

    Role,

    RoleFormState,

    RoleSearchRequest,

    RoleListResponse

} from "../types/role";

export const getRoles = async (

    search: RoleSearchRequest

): Promise<RoleListResponse> => {

    const keyword =

        search.keyword.toLowerCase();

    let result = roleMock;

    if (keyword) {

        result = roleMock.filter(role =>

            role.roleCode
                .toLowerCase()
                .includes(keyword)

            ||

            role.description
                .toLowerCase()
                .includes(keyword)

        );

    }

    const start =

        (search.page - 1) * search.size;

    const end =

        start + search.size;

    return {

        list: result.slice(start, end),

        total: result.length

    };

};

export const getRoleByCode = async (

    code: string

): Promise<Role | undefined> => {

    return roleMock.find(

        role => role.roleCode === code

    );

};

export const createRole = async (

    form: RoleFormState

): Promise<void> => {

    roleMock.unshift({

        id: Date.now(),

        createdAt: new Date()

            .toISOString()

            .substring(0, 10),

        ...form

    });

};

export const updateRole = async (

    role: Role

): Promise<void> => {

    const index = roleMock.findIndex(

        item => item.id === role.id

    );

    if (index >= 0) {

        roleMock[index] = role;

    }

};

export const deleteRole = async (

    id: number

): Promise<void> => {

    const index = roleMock.findIndex(

        item => item.id === id

    );

    if (index >= 0) {

        roleMock.splice(index, 1);

    }

};