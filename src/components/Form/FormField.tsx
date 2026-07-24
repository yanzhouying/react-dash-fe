interface FormFieldProps {

    label: string;

    required?: boolean;

    children: React.ReactNode;

}
/***
 * 사용법
 * <FormField label="제목" required>

    <FormInput<NoticeForm>

        field="title"

        value={form.title}

        updateField={updateField}

    />

</FormField>

<FormField label="분류">

    <FormSelect<NoticeForm>

        field="category"

        value={form.category}

        options={CATEGORY_OPTIONS}

        updateField={updateField}

    />

</FormField>

<FormField label="내용">

    <FormTextarea<NoticeForm>

        field="content"

        value={form.content}

        rows={15}

        updateField={updateField}

    />

</FormField>
 */

const FormField = ({
    label,
    
    required,
    children
}: FormFieldProps) => {


    return (

        <div className="grid gap-2">

            <label className="text-sm font-medium" >

                {label}

                {required && (

                    <span className="ml-1 text-red-500">

                        *

                    </span>

                )}

            </label>

            {children}

        </div>

    );

};

export default FormField;