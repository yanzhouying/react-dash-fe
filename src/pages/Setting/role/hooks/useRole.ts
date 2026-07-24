import { useEffect, useState } from "react";

import type {
    Role,
    RoleSearchRequest
} from "../types/role";

import { getRoles } from "../services/roleService";

const PAGE_SIZE = 10;

const DEFAULT_SEARCH: RoleSearchRequest = {

    keyword: "",

    page: 1,

    size: PAGE_SIZE

};

const useRole = () => {

    const [roles, setRoles] = useState<Role[]>([]);

    const [totalCount, setTotalCount] = useState(0);

    const [selectedRole, setSelectedRole] =
        useState<Role>();

    const [search, setSearch] =
        useState<RoleSearchRequest>(DEFAULT_SEARCH);

    const loadRoles = async () => {

        const result = await getRoles(search);

        setRoles(result.list);

        setTotalCount(result.total);

    };

    const handleKeywordChange = (
        keyword: string
    ) => {

        setSearch(prev => ({
            ...prev,
            keyword
        }));

    };

    const handleSearch = () => {

        setSearch(prev => ({
            ...prev,
            page: 1
        }));

    };

    const handlePageChange = (
        page: number
    ) => {

        setSearch(prev => ({
            ...prev,
            page
        }));

    };

    const handleCreate = () => {

        setSelectedRole(undefined);

    };

    const handleDetail = (
        role: Role
    ) => {

        setSelectedRole(role);

    };

    useEffect(() => {

        void loadRoles();

    }, [search]);

    return {

        roles,

        totalCount,

        selectedRole,

        search,

        handleKeywordChange,

        handleSearch,

        handlePageChange,

        handleCreate,

        handleDetail,

        loadRoles

    };

};

export default useRole;