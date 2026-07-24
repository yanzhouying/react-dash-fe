import { Button } from "@/components/ui/button";

interface Props {

    mode: "create" | "detail";

    onSave: () => void;

    onCancel: () => void;

}

export default function RoleAction({

    mode,

    onSave,

    onCancel

}: Props) {

    return (

        <div className="flex justify-end gap-2">

            <Button

                type="button"

                variant="outline"

                onClick={onCancel}

            >

                취소

            </Button>

            <Button

                type="button"

                onClick={onSave}

            >

                {

                    mode === "create"

                        ? "등록"

                        : "저장"

                }

            </Button>

        </div>

    );

}