/**
 * 
 */

interface ObservationTargetCardProps {

    name: string;

    inmateNumber: string;

    type: string;

    description: string;

    level?: "HIGH" | "MEDIUM" | "LOW";

}

const ObservationTargetCard = ({
    name,
    inmateNumber,
    type,
    description,
    level = "HIGH"
}: ObservationTargetCardProps) => {

    const levelText = {
        HIGH: "고위험",
        MEDIUM: "주의",
        LOW: "관찰"
    };

    return (

        <div
            className="
                min-w-0
                bg-white
                border
                rounded-sm
                overflow-hidden
                cursor-pointer
                hover:bg-slate-50
            "
        >

            {/* Card Header */}
            <div
                className="
                    px-3
                    py-2
                    border-b
                    flex
                    items-center
                    justify-between
                "
            >

                <div className="flex items-center gap-2">

                    <span className="text-sm font-semibold">
                        {name}
                    </span>

                    <span className="text-[11px] text-slate-400">
                        {inmateNumber}
                    </span>

                </div>


                <span
                    className={`
                        px-1.5
                        py-0.5
                        rounded
                        text-[10px]
                        ${
                            level === "HIGH"
                                ? "bg-red-100 text-red-600"
                                : level === "MEDIUM"
                                    ? "bg-yellow-100 text-yellow-600"
                                    : "bg-slate-100 text-slate-600"
                        }
                    `}
                >
                    {levelText[level]}
                </span>

            </div>


            {/* Card Body */}
            <div className="px-3 py-2">

                <div className="mb-1">

                    <span
                        className="
                            inline-block
                            px-1.5
                            py-0.5
                            mr-1
                            rounded
                            bg-slate-100
                            text-[10px]
                            text-slate-600
                        "
                    >
                        {type}
                    </span>

                </div>


                <p
                    className="
                        text-xs
                        text-slate-600
                        leading-5
                        line-clamp-2
                    "
                >
                    {description}
                </p>

            </div>

        </div>

    );

};

export default ObservationTargetCard;