import { useEffect, useState } from "react";

import { useForm } from "@/hooks/useForm";

import type {
    Notice,
    NoticeFormState
} from "../types/notice";

import {
    createNotice,
    updateNotice,
    getNotice
} from "../services/noticeService";

const EMPTY_FORM: NoticeFormState = {

    title: "",

    content: "",

    isNotice: false,

    isActive: true

};

const useNoticeForm = (

    mode: "create" | "detail",

    noticeId?: number

) => {

     // ★ 추가
    // 수정 시 원본 Notice를 보관한다.
    // 저장할 때 다시 조회하지 않고 이 데이터를 그대로 사용한다.
    const [notice, setNotice] =  useState<Notice>();

    const {

        form,

        setForm,

        updateField,

        resetForm

    } = useForm<NoticeFormState>(EMPTY_FORM);

    console.log("useNoticeForm=======>");
    console.log("form", form);

    useEffect(() => {

        if (mode === "create") {
             // ★ 추가
            // 등록모드에서는 기존 공지 원본도 초기화한다.
            setNotice(undefined);

            resetForm();

            return;

        }

        if (!noticeId) {

            return;

        }

        const loadNotice = async () => {

            const result =
                await getNotice(noticeId);

            if (!result) {

                return;

            }

            // ★ 추가
            // 원본 데이터를 보관한다.
            // 저장 시 updateNotice()에서 사용한다.
            setNotice(result);

            // ★ 기존과 동일
            // 화면에서 수정할 Form 데이터 생성
            setForm({

                title: result.title,

                content: result.content,

                isNotice: result.isNotice,

                isActive: result.isActive

            });

        };

        loadNotice();

    }, [ 
        mode,
        noticeId,
        setForm,
        resetForm
    ]);

    const handleSave = async () => {

        if (mode === "create") {

            await createNotice({

                ...form

            });

            return;

        }

        if (!notice) {

            return;

        }

        await updateNotice({

            ...notice,

            ...form

        });

    };

    return {

        form,

        updateField,

        handleSave,

        resetForm

    };

};

export default useNoticeForm;