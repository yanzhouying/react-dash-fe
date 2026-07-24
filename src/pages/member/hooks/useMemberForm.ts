import { useEffect } from "react";
import { useForm } from "@/hooks/useForm";
import { uploadPhoto } from "../services/uploadService";

import type {
    MemberCreateRequest,Member
} from "../types/member";

import {createMember,updateMember} from "../services/memberService";
import {validateMember} from  "@/validation/memberValidator";

const EMPTY_FORM: MemberCreateRequest = {

    nickname: "",
    email: "",
    roleCode: "", 
    isActive: true,
    photoUrl: "",
    password: "",
    passwordChanged:true

};

const useMemberForm = (
     mode: "list" | "create" | "detail",

    member?: Member,

    onClose?: () => void

) => {

    const {
        form,
        setForm,
        updateField,
        resetForm
    } = useForm<MemberCreateRequest>(EMPTY_FORM);

    useEffect(() => {
            
        if (mode === "create") {

            resetForm();
            return;
        }

         if (!member) {
            return;
        }

        setForm({

            nickname: member.nickname,
            email: member.email,
            roleCode: member.roleCode,
            password: "",
            isActive: member.isActive,
            photoUrl: member.photoUrl,
            passwordChanged:member.passwordChanged

        });
        
    }, [mode,member]);

    ///닉네임,이메일,작성자,비밀번호,사용여부 일괄처리
    // const updateField = <
    //     K extends keyof MemberCreateRequest
    // >(
    //     key: K,
    //     value: MemberCreateRequest[K]
    // ) => {

    //     setForm(prev => ({

    //         ...prev,

    //         [key]: value

    //     }));

    // };

        
    //사진
    const handlePhotoChange = async (
        file: File
    ) => {

        const photoUrl =
            await uploadPhoto(file);

    updateField("photoUrl", photoUrl);

    };

    //저장:await createMember(form)
    const handleSave = async () => {


        validateMember(form);

        if (mode === "create") {

            await createMember(form);

        } else {
            if (!member?.userId) {
                throw new Error("회원 id 없음");
            }

            await updateMember({
                userId: member.userId,
                createdAt:member.createdAt,
                ...form
            });

        }

        onClose?.();   // ← 반드시 있어야 함

    };
    //초기화
   const resetMemberForm  = () => {
    setForm(EMPTY_FORM);
    };

    return {

        form,

        updateField,

        handlePhotoChange,

        handleSave,

        resetForm:resetMemberForm 

    };
};


export default useMemberForm;