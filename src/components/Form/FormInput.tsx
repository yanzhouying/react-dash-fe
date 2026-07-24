import type { ReactNode } from "react";

interface FormInputProps<T> {

    label: ReactNode;

    field: keyof T;

    value: string;

    required?: boolean;

    type?: string;

    placeholder?: string;

    updateField: <K extends keyof T>(
        key: K,
        value: T[K]
    ) => void;

}

const FormInput = <T,>({
    label,
    field,
    value,
    required = false,
    type = "text",
    placeholder,
    updateField
}: FormInputProps<T>) => {

    const id = String(field);

    return (

        <label className="grid gap-2" >

            <span>

                {label}

                {required && (
                    <span className="text-red-500 ml-1">*</span>
                )}

            </span>

            <input
                id={id}
                name={id}
                type={type}

                value={value}

                placeholder={placeholder}

                onChange={(e)=>

                    updateField(
                        field,
                        e.target.value as T[keyof T]
                    )

                }

                className="
                    h-10
                    rounded-md
                    border
                    px-3
                "

            />

        </label>

    );

};

export default FormInput;