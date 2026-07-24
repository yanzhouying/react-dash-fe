
import MemberList from "./components/MemberList";
import MemberForm from "./components/MemberForm";
import { useState } from "react";
import type {Member,ScreenMode } from "./types/member"

/***
 * 조립만 전환을 담당
 */
const MemberPage=() => {
  
    const [mode, setMode] = useState<ScreenMode>("list");

    const [selectedMember, setSelectedMember] =useState<Member>();

    const handleCreate = () => {

        setSelectedMember(undefined);

        setMode("create");

    };

    const handleDetail = (member: Member) => {

        setSelectedMember(member);

        setMode("detail");

    };

    const handleClose = () => {

        setSelectedMember(undefined);

        setMode("list");

    };


    return (

        <section className="h-full">
        
            {mode === "list" && (
                <MemberList 
                   
                    onCreate={handleCreate}
                    onDetail={handleDetail}
                />
            )}

            {(mode === "create" || mode === "detail") && (
                <MemberForm 
                
                    mode={mode}

                    member={selectedMember}

                    onClose={handleClose}
                />
            )}

        </section>

    );

}



export default MemberPage;