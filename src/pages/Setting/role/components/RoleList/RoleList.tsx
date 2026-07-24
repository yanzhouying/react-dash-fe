import Pagination from "../../../../../components/Common/Pagination";

import RoleToolbar from "./RoleToolbar";

import RoleTable from "./RoleTable";

import useRole from "../../hooks/useRole";

import type { Role } from "../../types/role";

interface Props{

    onCreate:()=>void;

    onDetail:(role:Role)=>void;

}

const RoleList=({

    onCreate,

    onDetail

}:Props)=>{

    const{

        roles,

        totalCount,

        search,

        handleKeywordChange,

        handleSearch,

        handlePageChange

    }=useRole();

    return(

        <div
            className="
                rounded-lg
                border
                bg-white
            "
        >

            <RoleToolbar

                keyword={search.keyword}

                onKeywordChange={handleKeywordChange}

                onSearch={handleSearch}

                onCreate={onCreate}

            />

            <RoleTable

                roles={roles}

                onDetail={onDetail}

            />

            <Pagination

                page={search.page}

                totalCount={totalCount}

                pageSize={search.size}

                onPageChange={handlePageChange}

            />

        </div>

    );

}

export default RoleList;