import { Button } from "@/components/ui/button";
import { Save, X } from "lucide-react";

interface Props {

    onSave: () => void | Promise<void>;

    onClose: () => void;

    saving?: boolean;

}

const NoticeAction = ({

    onSave,

    onClose,

    saving = false

}: Props) => {

    return (

        <div className="flex justify-end gap-2">

            <Button

                variant="outline"

                onClick={onClose}

            >

                <X className="mr-2 h-4 w-4" />

                취소

            </Button>

            <Button

                onClick={onSave}

                disabled={saving}

            >

                <Save className="mr-2 h-4 w-4" />

                {saving ? "저장중..." : "저장"}

            </Button>

        </div>

    );

};

export default NoticeAction;