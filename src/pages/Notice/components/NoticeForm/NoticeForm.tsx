import { useNavigate, useParams } from "react-router-dom";

import useNoticeForm from "../../hooks/useNoticeForm";

import NoticeBasicInfo from "./NoticeBasicInfo";
import NoticeAttachment from "./NoticeAttachment";
import NoticeCommentList from "./NoticeCommentList";
import NoticeCommentEditor from "./NoticeCommentEditor";
import NoticeAction from "./NoticeAction";
//여기서만 Props 방식사용안함 useParams방식 테스트


const  NoticeForm=()=> {

    const { id } = useParams();

    const navigate = useNavigate();

    const mode = id ? "detail" : "create";

    const {

        form,

        updateField,

        handleSave

    } = useNoticeForm(

        mode,

        Number(id)

    );

console.log("NoticeForm=======>");
    console.log(form);
console.log(Object.isFrozen(form));
console.log(typeof form);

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

                 onSave={async () => {

                    await handleSave();

                    navigate("/notice");

                }}

                onClose={() => navigate("/notice")}

            />

        </div>

    );

}


export default  NoticeForm;