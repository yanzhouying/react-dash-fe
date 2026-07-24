interface FormSwitchProps<T> {

    field: keyof T;

    value: boolean;

    updateField: <K extends keyof T>(
        key: K,
        value: T[K]
    ) => void;

}
/***
 * 사용법
 * <FormField label="사용여부">

    <FormSwitch<MemberCreateRequest>

        field="isActive"

        value={form.isActive}

        updateField={updateField}

    />

</FormField>
 */
const FormSwitch = <T,>({
    field,
    value,
    updateField
}: FormSwitchProps<T>) => {

    return (

        <button

            type="button"

            onClick={() =>
                updateField(
                    field,
                    (!value) as T[keyof T]
                )
            }

            className={`
                relative
                w-12
                h-6
                rounded-full
                transition-colors
                ${
                    value
                        ? "bg-blue-600"
                        : "bg-slate-300"
                }
            `}
        >

            <span
                className={`
                    absolute
                    top-0.5
                    left-0.5
                    h-5
                    w-5
                    rounded-full
                    bg-white
                    transition-transform
                    ${
                        value
                            ? "translate-x-6"
                            : ""
                    }
                `}
            />

        </button>

    );

};

export default FormSwitch;