import { useEffect, useState, useCallback } from "react";

import { useForm } from "@/hooks/useForm";

import {
    NOTICE_MODE,
    type Notice,
    type NoticeFormState
} from "../types/notice";
import {
    createNotice,
    updateNotice,
    getNotice
} from "../services/noticeService";

import { validateNotice } from "../validation/noticeValidator";
import { login } from "@/auth/services";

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
    const [originNotice, setOriginNotice] =   useState<Notice>();
    const [saving, setSaving] = useState(false);

   

    const {

        form,

        setForm,

        updateField,

        resetForm

    } = useForm<NoticeFormState>(EMPTY_FORM);


    const loadNotice = useCallback(async () => {

        if (!noticeId) {

            return;

        }

        const result = await getNotice(noticeId);

        if (!result) {

            return;

        }

        setOriginNotice(result);

        setForm({

            title: result.title,
            content: result.content,
            isNotice: result.isNotice,
            isActive: result.isActive

        });

    }, [
        noticeId,
        setForm
    ]);

        useEffect(() => {

            if (mode === NOTICE_MODE.CREATE) {
                /**초기화 등록->수정->등록시 초기화보장 */
                setOriginNotice(undefined);
                resetForm();
                return;

            }

            loadNotice();

        }, [
            mode,
            loadNotice,
            resetForm
        ]);

      
        /**
         * 공지 등록
         */
        const createNoticeData = async (): Promise<boolean> => {

            await createNotice(form);

            return true;

        };

        /**
         * 공지 수정
         */
        const updateNoticeData = async (): Promise<boolean> => {

            if (!originNotice) {

                return false;

            }

            await updateNotice({

                ...originNotice,

                ...form

            });

            return true;

        };

        /**
         * 저장
         */
        const handleSave = async (): Promise<boolean> => {

            const errors = validateNotice(form);

            if (errors.length > 0) {

                alert(errors.join("\n"));

                return false;

            }

            setSaving(true);

            try {

                if (mode === NOTICE_MODE.CREATE) {

                    return await createNoticeData();

                }

                return await updateNoticeData();

            } catch (e) {

                console.error(e);

                return false;

            } finally {

                setSaving(false);

            }

        };


    return {

        form,

        updateField,

        handleSave,

        saving

    };

};

export default useNoticeForm;