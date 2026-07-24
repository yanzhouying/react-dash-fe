
/***
 * 사용법
 * <FormSelect<NoticeForm>

    field="category"

    value={form.category}

    options={[

        {
            label: "공지",
            value: "NOTICE"
        },
        {
            label: "이벤트",
            value: "EVENT"
        },
        {
            label: "점검",
            value: "MAINTENANCE"
        }

    ]}

    updateField={updateField}

/>
 */
import FormField from "./FormField";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "../ui/select";

interface Option {

    label: string;

    value: string;

}

interface FormSelectProps<T> {

    label?: string;

    field: keyof T;

    value: string;

    options: Option[];

    placeholder?: string;

    disabled?: boolean;

    updateField: <K extends keyof T>(
        key: K,
        value: T[K]
    ) => void;

}

const FormSelect = <T,>({

    label,

    field,

    value,

    options,

    placeholder = "선택하세요.",

    disabled,

    updateField

}: FormSelectProps<T>) => {

    const select = (

        <Select

            value={value}

            disabled={disabled}

            onValueChange={(value) =>

                updateField(
                    field,
                    value as T[keyof T]
                )

            }

        >

            <SelectTrigger className="w-full">

                <SelectValue

                    placeholder={placeholder}

                />

            </SelectTrigger>

            <SelectContent>

                {options.map(option => (

                    <SelectItem

                        key={option.value}

                        value={option.value}

                    >

                        {option.label}

                    </SelectItem>

                ))}

            </SelectContent>

        </Select>

    );

    if (!label) {

        return select;

    }

    return (

        <FormField label={label}>

            {select}

        </FormField>

    );

};

export default FormSelect;