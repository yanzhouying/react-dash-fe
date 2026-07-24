import { ImagePlus } from "lucide-react";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
interface MemberPhotoProps {

    photoUrl?: string;

    onPhotoChange: (file: File) => void;

}

const MemberPhoto = ({
    photoUrl,
    onPhotoChange
}: MemberPhotoProps) => {


    return (

        <Card className="w-60">

            <CardHeader>

                <CardTitle>

                    회원사진

                </CardTitle>

            </CardHeader>

            <CardContent className="space-y-4">

                <div
                    className="
                        aspect-square
                        rounded-lg
                        border
                        overflow-hidden
                        flex
                        items-center
                        justify-center
                        bg-muted
                    "
                >

                    {

                        photoUrl

                            ? (

                                <img

                                    src={photoUrl}

                                    alt="회원사진"

                                    className="
                                        h-full
                                        w-full
                                        object-cover
                                    "

                                />

                            )

                            : (

                                <ImagePlus

                                    className="size-12 text-muted-foreground"

                                />

                            )

                    }

                </div>

                <Button

                    asChild

                    variant="outline"

                    className="w-full"

                >

                    <label className="cursor-pointer">

                        사진 업로드

                        <input

                            hidden

                            type="file"

                            accept="image/*"

                            onChange={(e) => {

                                const file =

                                    e.target.files?.[0];

                                if (file) {

                                    onPhotoChange(file);

                                }

                            }}

                        />

                    </label>

                </Button>

            </CardContent>

        </Card>

    );

};

export default MemberPhoto;