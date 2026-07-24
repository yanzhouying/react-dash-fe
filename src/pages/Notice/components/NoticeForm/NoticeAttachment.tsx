import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";

import {
    Button
} from "@/components/ui/button";

import {
    Paperclip
} from "lucide-react";

export default function NoticeAttachment() {

    return (

        <Card>

            <CardHeader>

                <CardTitle>

                    첨부파일

                </CardTitle>

            </CardHeader>

            <CardContent className="space-y-4">

                <div className="rounded-md border p-6 text-center text-slate-400">

                    첨부파일이 없습니다.

                </div>

                <Button
                    variant="outline"
                >

                    <Paperclip className="mr-2 h-4 w-4"/>

                    파일 선택

                </Button>

            </CardContent>

        </Card>

    );

}