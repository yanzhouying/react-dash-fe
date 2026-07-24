import { useState,useCallback } from "react";

export function useForm<T extends Record<string, any>>(initialValue: T) {

    const [form, setForm] = useState<T>(initialValue);
//useCallback 없으면 공지사항에서 무한반복됨.
    const updateField = useCallback(<K extends keyof T>(
        key: K,
        value: T[K]
    ) => {

        setForm(prev => ({
            ...prev,
            [key]: value
        }));

    },[]);

    const reset = useCallback(() => {

        setForm(initialValue);

    },[initialValue]);

    return {

        form,

        setForm,

        updateField,

        resetForm: reset

    };

}