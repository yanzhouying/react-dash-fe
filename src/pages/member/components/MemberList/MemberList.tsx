import MemberToolbar from "./MemberToolbar";
import MemberTable from "./MemberTable";
import {Pagination} from "../../../../components/Common";

import useMember from "../../hooks/useMembers";
import type {Member}from "../../types/member";
interface MemberListProps {
   
    onCreate: () => void;

    onDetail: (member: Member) => void;

}


const MemberList = ({
   
    onCreate,
    onDetail
}: MemberListProps) => {

    const {

        members,

        totalCount,

        search,

        handleKeywordChange,

        handleSearchTypeChange,

        handleSearch,

        handlePageChange

    } = useMember();

    return (

        <div className="rounded-lg border bg-white">

            <MemberToolbar
               
                search={search}
                onKeywordChange={handleKeywordChange}
                onSearchTypeChange={handleSearchTypeChange}
                onCreate={onCreate}
                onSearch={handleSearch}

                
            />

            <MemberTable
                members={members}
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

};

export default MemberList;