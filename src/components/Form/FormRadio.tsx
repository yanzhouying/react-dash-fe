interface FormRadioProps<T> {

    label: string;

    field: keyof T;

    value: boolean;

    updateField: <K extends keyof T>(
        key: K,
        value: T[K]
    ) => void;

}

const FormRadio = <T,>({
    label,
    field,
    value,
    updateField
}: FormRadioProps<T>) => {

    return (

        <div className="grid gap-2">

            <span>{label}</span>

            <div className="flex gap-5">

                <label>

                    <input

                        type="radio"

                        checked={value}

                        onChange={()=>

                            updateField(
                                field,
                                true as T[keyof T]
                            )

                        }

                    />

                    사용

                </label>

                <label>

                    <input

                        type="radio"

                        checked={!value}

                        onChange={()=>

                            updateField(
                                field,
                                false as T[keyof T]
                            )

                        }

                    />

                    미사용

                </label>

            </div>

        </div>

    );

};

export default FormRadio;