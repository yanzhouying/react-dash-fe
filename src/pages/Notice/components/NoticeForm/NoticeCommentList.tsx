import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";

import {
    Separator
} from "@/components/ui/separator";

export default function NoticeCommentList(){

    return(

        <Card>

            <CardHeader>

                <CardTitle>

                    댓글 (0)

                </CardTitle>

            </CardHeader>

            <CardContent>

                <div className="text-center text-slate-400 py-8">

                    등록된 댓글이 없습니다.

                </div>

                <Separator/>

            </CardContent>

        </Card>

    );

}