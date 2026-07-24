import { ImagePlus } from "lucide-react";

interface FormImageUploadProps {

    imageUrl?: string;

    onChange: (
        file: File
    ) => void;

}

const FormImageUpload = ({
    imageUrl,
    onChange
}: FormImageUploadProps) => {

    return (

        <div className="flex flex-col gap-4">

            <div
                className="
                    w-56
                    h-56
                    border
                    rounded-lg
                    bg-slate-50
                    overflow-hidden
                    flex
                    items-center
                    justify-center
                "
            >

                {

                    imageUrl ?

                    (

                        <img

                            src={imageUrl}

                            className="
                                w-full
                                h-full
                                object-cover
                            "

                        />

                    )

                    :

                    (

                        <ImagePlus
                            size={40}
                        />

                    )

                }

            </div>

            <label
                className="
                    h-10
                    rounded-md
                    border
                    flex
                    justify-center
                    items-center
                    cursor-pointer
                "
            >

                사진 업로드

                <input

                    hidden

                    type="file"

                    accept="image/*"

                    onChange={(e)=>{

                        const file =
                            e.target.files?.[0];

                        if(file){

                            onChange(file);

                        }

                    }}

                />

            </label>

        </div>

    );

};

export default FormImageUpload;