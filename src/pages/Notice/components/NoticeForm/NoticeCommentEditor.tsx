import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";

import {
    Textarea
} from "@/components/ui/textarea";

import {
    Button
} from "@/components/ui/button";

export default function NoticeCommentEditor(){

    return(

        <Card>

            <CardHeader>

                <CardTitle>

                    댓글 작성

                </CardTitle>

            </CardHeader>

            <CardContent className="space-y-4">

                <Textarea

                    rows={4}

                    placeholder="댓글을 입력하세요."

                />

                <div className="flex justify-end">

                    <Button>

                        등록

                    </Button>

                </div>

            </CardContent>

        </Card>

    );

}