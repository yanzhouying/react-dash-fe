import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";

import { Label } from "@/components/ui/label";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";

import { Textarea,Switch } from "@/components/ui";

import type { RoleFormState } from "../../types/role";

interface Props {

    form: RoleFormState;

    updateField: <
        K extends keyof RoleFormState
    >(
        key: K,
        value: RoleFormState[K]
    ) => void;

}

const roleOptions = [

    {
        value: "ADMIN",
        label: "관리자"
    },
    {
        value: "USER",
        label: "일반 사용자"
    },
    {
        value: "MANAGER",
        label: "매니저"
    }

];

export default function RoleBasicInfo({

    form,

    updateField

}: Props) {

    return (

        <Card>

            <CardHeader>

                <CardTitle>

                    기본정보

                </CardTitle>

            </CardHeader>

            <CardContent className="space-y-6">

                <div className="space-y-2">

                    <Label>

                        권한그룹

                    </Label>

                    <Select

                        value={form.roleCode}

                        onValueChange={(value) =>

                            updateField(

                                "roleCode",

                                value

                            )

                        }

                    >

                        <SelectTrigger className="w-full">

                            <SelectValue placeholder="권한그룹 선택" />

                        </SelectTrigger>

                        <SelectContent>

                            {

                                roleOptions.map(role => (

                                    <SelectItem

                                        key={role.value}

                                        value={role.value}

                                    >

                                        {role.label}

                                    </SelectItem>

                                ))

                            }

                        </SelectContent>

                    </Select>

                </div>

                <div className="space-y-2">

                    <Label>

                        설명

                    </Label>

                    <Textarea

                        rows={4}

                        value={form.description}

                        onChange={(e) =>

                            updateField(

                                "description",

                                e.target.value

                            )

                        }

                        placeholder="권한 설명"

                    />

                </div>


                <div className="space-y-2">
                    <Label htmlFor="role-is-active">

                            사용여부

                        </Label>                

                <div className="flex items-center gap-4 rounded-md border p-4">
                   
                        <p className="text-sm text-muted-foreground">

                            {form.isActive ? "사용" : "미사용"}

                        </p>

                    <Switch

                        id="role-is-active"

                        className="h-[18px] w-8 bg-zinc-300 data-[state=checked]:bg-zinc-950 data-[state=unchecked]:bg-zinc-300"

                        checked={form.isActive}

                        onCheckedChange={(checked) =>

                            updateField(

                                "isActive",

                                checked

                            )

                        }

                    />

                </div>
                </div>
            </CardContent>

        </Card>

    );

}
