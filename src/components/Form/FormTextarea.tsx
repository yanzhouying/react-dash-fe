interface FormTextareaProps<T> {

    field: keyof T;

    value: string;

    rows?: number;

    placeholder?: string;

    updateField: <K extends keyof T>(
        key: K,
        value: T[K]
    ) => void;

}
/***
 * 사용법
 * <FormTextarea<NoticeForm>

    field="content"

    value={form.content}

    rows={12}

    placeholder="공지내용을 입력하세요."

    updateField={updateField}

/>
 */

const FormTextarea = <T,>({
    field,
    value,
    rows = 8,
    placeholder,
    updateField
}: FormTextareaProps<T>) => {
const id = String(field);
    return (

        <textarea

            id={id}
            name={id}

            rows={rows}

            value={value}

            placeholder={placeholder}

            onChange={(e)=>

                updateField(
                    field,
                    e.target.value as T[keyof T]
                )

            }

            className="
                w-full
                rounded-md
                border
                border-slate-300
                p-3
                resize-none
                focus:border-blue-500
                focus:outline-none
            "

        />

    );

};

export default FormTextarea;