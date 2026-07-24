import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";

import {
    Label
} from "@/components/ui";

import type { NoticeFormState } from "../../types/notice";

import {FormTextarea,FormSwitch,FormInput ,FormField } from "@/components/Form";


interface Props {

    form: NoticeFormState;

    updateField: <K extends keyof NoticeFormState>(
        key: K,
        value: NoticeFormState[K]
    ) => void;

}

const  NoticeBasicInfo =({

    form,

    updateField

}: Props) =>{
console.log("NoticeBasicInfo=======>");
    console.log(form);
console.log(Object.isFrozen(form));
console.log(typeof form);

    return (

        <Card>

            <CardHeader>

                <CardTitle>

                    공지정보

                </CardTitle>

            </CardHeader>

            <CardContent className="space-y-6">

              

                  <FormInput<NoticeFormState>
                            label="제목"
                            field="title"
                            value={form.title}
                            required
                            updateField={updateField}
                            placeholder="제목을 입력하세요."
                        />
                <FormField  label="상단공지" >

                  <div className="flex items-center justify-between rounded-md border p-4">
                    <div>
                        <Label>
                            상단공지
                        </Label>

                        <p className="text-sm text-muted-foreground">
                            메인 상단에 고정됩니다.
                        </p>

                    </div>

                    <FormSwitch<NoticeFormState>
                        field="isNotice"
                        value={form.isNotice}
                        updateField={updateField}
                    />
                </div>

                </FormField>               

                
                    
                    <FormField  label="내용" >
                    <FormTextarea<NoticeFormState>
                            rows={8}
                            field="content"
                            value={form.content}
                            updateField={updateField}
                            placeholder="내용을 입력하세요."
                    />
                    </FormField>
                

            </CardContent>

        </Card>

    );

}

export default NoticeBasicInfo;