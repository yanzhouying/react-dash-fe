import RoleSearch from "./RoleSearch";

interface Props {

    keyword: string;

    onKeywordChange:(keyword:string)=>void;

    onSearch:()=>void;

    onCreate:()=>void;

}

const RoleToolbar=({

    keyword,

    onKeywordChange,

    onSearch,

    onCreate

}:Props)=>{

    return(

        <div
            className="
                flex
                justify-between
                items-center
                p-5
                border-b
            "
        >

            <RoleSearch

                keyword={keyword}

                onKeywordChange={onKeywordChange}

                onSearch={onSearch}

            />

            <button

                onClick={onCreate}

                className="
                    h-10
                    px-4
                    rounded-md
                    bg-slate-900
                    text-white
                "

            >

                등록

            </button>

        </div>

    );

}

export default RoleToolbar;