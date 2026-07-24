/**
 * 사용법
 * {members.length === 0 && (

    <EmptyState

        title="회원이 없습니다."

        description="회원을 등록해 주세요."

    />

)}
*/
interface EmptyStateProps {

    title?: string;

    description?: string;

}

const EmptyState = ({

    title = "데이터가 없습니다.",

    description

}: EmptyStateProps) => {

    return (

        <div className="py-16 text-center">

            <div className="text-lg font-semibold">

                {title}

            </div>

            {description && (

                <p className="mt-2 text-sm text-muted-foreground">

                    {description}

                </p>

            )}

        </div>

    );

};

export default EmptyState;