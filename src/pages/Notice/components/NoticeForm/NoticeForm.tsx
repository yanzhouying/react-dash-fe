import { useNavigate, useParams } from "react-router-dom";

import useNoticeForm from "../../hooks/useNoticeForm";
import useNoticeDetail from "../../hooks/useNoticeDetail";
import {
    NOTICE_MODE
} from "../../types/notice";
import NoticeBasicInfo from "./NoticeBasicInfo";
import NoticeAttachment from "./NoticeAttachment";
import NoticeCommentList from "./NoticeCommentList";
import NoticeCommentEditor from "./NoticeCommentEditor";
import NoticeAction from "./NoticeAction";
//여기서만 Props 방식사용안함 useParams방식 테스트

// NoticeForm은 조립만 합니다.
const  NoticeForm=()=> {

    const { id } = useParams();
  
    const navigate = useNavigate();

    const mode = id ? NOTICE_MODE.DETAIL : NOTICE_MODE.CREATE;

    const {

        form,

        updateField,

        handleSave,

        saving

    } = useNoticeForm(

        mode,

        Number(id)

    );

    // 상세 진입 이벤트
    useNoticeDetail(

        mode,

        Number(id)

    );

console.log("NoticeForm=======>");

    return (

        <div className="space-y-6">

            <NoticeBasicInfo

                form={form}

                updateField={updateField}

            />

            <NoticeAttachment />

            <NoticeCommentList />

            <NoticeCommentEditor />

           <NoticeAction

                saving={saving}

                onSave={async () => {

                    const success = await handleSave();

                    if (success) {

                        navigate("/notice");

                    }

                }}

                onClose={() =>

                    navigate("/notice")

                }

            />
        </div>

    );

}


export default  NoticeForm;