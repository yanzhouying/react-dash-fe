/**
 * 수용기관 현황 요약
 */
interface SummaryCardProps {

    label: string;

    value: number;

    unit?: string;

}

const SummaryCard = ({

    label,

    value,

    unit = "명"

}: SummaryCardProps) => {

    return (

        <div
            className="
                flex-1
                min-w-0
                h-16
                px-4
                border
                bg-white
                flex
                items-center
                justify-between
            "
        >

            <span className="text-xs text-slate-600">
                {label}
            </span>

            <div className="flex items-center gap-1">

                <strong className="text-lg font-semibold">
                    {value.toLocaleString()}
                </strong>

                <span className="text-xs">
                    {unit}
                </span>

            </div>

        </div>

    );

};

export default SummaryCard;