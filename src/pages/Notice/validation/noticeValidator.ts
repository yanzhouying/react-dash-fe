import type {
    NoticeFormState
} from "../types/notice";

/**
 * 공지 입력값 검증
 *
 * 정상 : null
 * 오류 : 오류메시지
 */
export const validateNotice = (

    form: NoticeFormState

): string[] => {

    const errors: string[] = [];

    if (!form.title.trim()) {

        errors.push("제목을 입력하세요.");

    }

    if (form.title.length > 100) {

        errors.push("제목은 100자 이하입니다.");

    }

    if (!form.content.trim()) {

        errors.push("내용을 입력하세요.");

    }

     if (form.content.length > 4000) {

        errors.push("내용은 4000자 이하입니다.");

    }


    return errors;

};


