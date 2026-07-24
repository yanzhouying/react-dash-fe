import { useEffect } from "react";

import { useForm } from "@/hooks/useForm";

import type {
    Role,
    RoleFormState
} from "../types/role";

import {
    createRole,
    updateRole
} from "../services/roleService";

const EMPTY_FORM: RoleFormState = {

    roleCode: "",

    description: "",

    menuCodes: [],

    isActive: true

};

const useRoleForm = (

    mode: "create" | "detail",

    role?: Role,

    onClose?: () => void

) => {

   
    const {

        form,

        setForm,

        updateField //특정필드갱신목적

    } = useForm<RoleFormState>(EMPTY_FORM);


    useEffect(() => {

        if (!role) {

            setForm(EMPTY_FORM);

            return;

        }

        setForm({

            roleCode: role.roleCode,

            description: role.description,

            menuCodes: role.menuCodes,

            isActive: role.isActive

        });

    }, [role]);


    const handleSave = async () => {

        if (mode === "create") {

            await createRole(form);

        } else {

            if (!role) {

                return;

            }

            await updateRole({

                id: role.id,

                createdAt: role.createdAt,

                ...form

            });

        }

        onClose?.();

    };


    

    return {

        form,

        updateField,

        handleSave

    };

};

export default useRoleForm;