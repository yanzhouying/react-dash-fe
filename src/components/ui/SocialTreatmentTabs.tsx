interface SocialTreatmentTabsProps {
    tabs: SocialTreatmentGrade[];
    activeGrade: SocialTreatmentGrade;
    onChange: (grade: SocialTreatmentGrade) => void;
}

const SocialTreatmentTabs = ({
    tabs,
    activeGrade,
    onChange
}: SocialTreatmentTabsProps) => {

    return (
        <div className="flex border-b border-slate-200">

            {tabs.map((grade) => {

                const active =
                    activeGrade === grade;

                return (
                    <button
                        key={grade}
                        type="button"
                        onClick={() => onChange(grade)}
                        className={`
                            px-4
                            py-2
                            text-sm
                            font-medium
                            border-b-2
                            transition-colors
                            ${
                                active
                                    ? "border-blue-600 text-blue-600"
                                    : "border-transparent text-slate-500 hover:text-slate-800"
                            }
                        `}
                    >
                        {grade}
                    </button>
                );

            })}

        </div>
    );
};

export default SocialTreatmentTabs;