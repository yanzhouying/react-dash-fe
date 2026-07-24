import { useState } from "react";

import RoleList from "./components/RoleList";

import RoleForm from "./components/RoleForm";

import type {
    Role,
    RoleMode
} from "./types/role";

const RolePage = () => {

    const [mode, setMode] =
        useState<RoleMode>("list");

    const [selectedRole, setSelectedRole] =
        useState<Role>();

    const handleCreate = () => {

        setSelectedRole(undefined);

        setMode("create");

    };

    const handleDetail = (
        role: Role
    ) => {

        setSelectedRole(role);

        setMode("detail");

    };

    const handleClose = () => {

        setSelectedRole(undefined);

        setMode("list");

    };

    return (

        <section className="h-full">

            {mode === "list" && (

                <RoleList

                    onCreate={handleCreate}

                    onDetail={handleDetail}

                />

            )}

            {(mode === "create" ||
                mode === "detail") && (

                <RoleForm

                    mode={mode}

                    role={selectedRole}

                    onClose={handleClose}

                />

            )}

        </section>

    );

};

export default RolePage;