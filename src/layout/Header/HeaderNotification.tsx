import { Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Dropdown from "@/components/Common/Dropdown";

import useHeaderNotice from "@/pages/Notice/hooks/useHeaderNotice";
//import {useState} from "react";

// const notifications = [
//     {
//         id: 1,
//         title: "신규 회원이 가입했습니다.",
//         read: false
//     },
//     {
//         id: 2,
//         title: "공지사항이 등록되었습니다.",
//         read: true
//     },
//     {
//         id: 3,
//         title: "배치 작업이 완료되었습니다.",
//         read: false
//     }
// ];
const HeaderNotification=()=> {


    const {

        unreadCount,

        refresh,

        notifications

    } = useHeaderNotice();
    const navigate = useNavigate();


    return (
 <Dropdown
            trigger={
        <button
       
            className="
                w-10
                h-10
                rounded-lg
                hover:bg-slate-100
                flex
                items-center
                justify-center
            "
        >

            <Bell size={20} />
             {unreadCount > 0 && (

            <span
                className="
                    absolute
                    top-1
                    right-1
                    bg-red-500
                    text-white
                    text-[10px]
                    rounded-full
                    w-4
                    h-4
                    flex
                    items-center
                    justify-center
                "
            >
                {unreadCount}
            </span>

        )}
        </button>
    }
>   


<div
    className="
        absolute
        right-0
        top-0
        w-80
        bg-white
        rounded-lg
        border
        shadow-lg
        overflow-hidden
    "
>

    <div className="px-4 py-3 border-b font-semibold">

        알림

    </div>

    {notifications.map(item => (

            <div
                key={item.id}
                onClick={() => {

                    navigate(

                        `/notice/${item.id}`

                    );

                }}

                className={`
                    px-4
                    py-3
                    border-b
                    cursor-pointer
                    hover:bg-slate-50
                    ${
                        !item.isActive
                            ? "bg-blue-50"
                            : ""
                    }
                `}
            >

            {item.title}

        </div>

    ))}

</div>


</Dropdown>

    );

}


export default HeaderNotification;