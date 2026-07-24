import { Save, X } from "lucide-react";

interface MemberActionProps {

    onSave: () => void;

    onClose: () => void;

}

const MemberAction = ({
    onSave,
    onClose
}: MemberActionProps) => {

    return (

        <div
            className="
                mt-8
                flex
                justify-end
                gap-3
                border-t
                pt-5
            "
        >

            <button
                onClick={onClose}
                className="
                    flex
                    items-center
                    justify-center
                    gap-2
                    h-10
                    px-5
                    rounded-md
                    border
                    hover:bg-slate-100
                    transition-colors
                "
            >
                <X size={16} />
                닫기
            </button>

            <button

                onClick={onSave}

                className="
                    h-10
                    px-5
                    rounded-md
                    bg-blue-600
                    text-white
                    flex
                    items-center
                    gap-2
                "

            >

                <Save size={16}/>

                저장

            </button>

        </div>

    );

};

export default MemberAction;