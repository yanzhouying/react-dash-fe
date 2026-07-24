import type {
    Role
} from "../../types/role";


import RoleBasicInfo from "./RoleBasicInfo";
import RolePermission from "./RolePermission";
import RoleAction from "./RoleAction";
import useRoleForm from "../../hooks/useRoleForm";


interface Props {

    mode: "create" | "detail";
    role?: Role;
    onClose: () => void;

}

export default function RoleForm({

    mode,

    role,

    onClose

}: Props) {

    const {
        form,
        updateField,
        handleSave
    } = useRoleForm(
        mode,
        role,
        onClose
    );

    return (

        <div className="space-y-6">

            <RoleBasicInfo

                form={form}

                updateField={updateField}

            />

            <RolePermission

                menuCodes={form.menuCodes}

                onChange={(codes)=>

                    updateField(

                        "menuCodes",

                        codes

                    )

                }

            />

            <RoleAction

                mode={mode}

                onSave={handleSave}

                onCancel={onClose}

            />

        </div>

    );

}
