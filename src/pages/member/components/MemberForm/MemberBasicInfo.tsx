import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type {
    MemberCreateRequest,
    ScreenMode
} from "../../types/member";

import {roleOptions} from "../../mock/memberMock"; 


import {FormInput,FormRadio, FormSelect } from "@/components/Form";

interface MemberBasicInfoProps {

    mode: ScreenMode;

    form: MemberCreateRequest;

    updateField: <
        K extends keyof MemberCreateRequest
    >(
        key: K,
        value: MemberCreateRequest[K]
    ) => void;

}


// const roleOptions = [

//     {
//         value: "ADMIN",
//         label: "관리자"
//     },
//     {
//         value: "USER",
//         label: "일반 사용자"
//     },
//     {
//         value: "MNGR",
//         label: "매니저"
//     }

// ];


const MemberBasicInfo = ({
   
    form,
    updateField
}: MemberBasicInfoProps) => {

    return (

        <Card>

    <CardHeader>

        <CardTitle>

            기본정보

        </CardTitle>

    </CardHeader>

    <CardContent className="space-y-5">

        <FormInput<MemberCreateRequest>
            label="닉네임"
            field="nickname"
            value={form.nickname}
            updateField={updateField}
        />

        <FormInput<MemberCreateRequest>
            label="Email"
            field="email"
            value={form.email}
            required
            updateField={updateField}
        />

        <FormSelect<MemberCreateRequest>
            label="권한"
            field="roleCode"
            value={form.roleCode}
            updateField={updateField}
            options={roleOptions}
        />

        <FormInput<MemberCreateRequest>
            label="비밀번호"
            field="password"
            type="password"
            value={form.password}
            updateField={updateField}
        />

        <FormRadio<MemberCreateRequest>
            label="사용여부"
            field="isActive"
            value={form.isActive}
            updateField={updateField}
        />

    </CardContent>

</Card>
    );

};

export default MemberBasicInfo;