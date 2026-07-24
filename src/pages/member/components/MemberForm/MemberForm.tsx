import type {
    Member,
    ScreenMode
} from "../../types/member";

import useMemberForm from "../../hooks/useMemberForm";
import MemberPhoto from "./MemberPhoto";
import MemberBasicInfo from "./MemberBasicInfo";
import MemberAction from "./MemberAction";

/***
 * 화면은 조립만
 */

interface MemberFormProps {

    mode: ScreenMode;

    member?: Member;

    onClose: () => void;

}


const MemberForm = ({
    mode,
    member,
    onClose
}: MemberFormProps) => {

    const {

    form,

    updateField,

    handlePhotoChange,

    handleSave

} = useMemberForm(mode, member,onClose);

return (

        <div className="space-y-6">

            {/* 상단 영역 */}
            <div className="flex items-start gap-6">

                    <MemberPhoto

                        photoUrl={form.photoUrl}

                        onPhotoChange={handlePhotoChange}

                    />
                    <div className="flex-1">
                        <MemberBasicInfo

                                mode={mode}

                                form={form}

                                updateField={updateField}

                            />
                    </div>
            </div>
                    <MemberAction

                        onSave={handleSave}

                        onClose={onClose}

                    />
           
        </div>

    );

};

export default MemberForm;