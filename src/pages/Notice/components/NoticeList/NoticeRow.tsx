import type {Notice } from "../../types/notice";

interface Props{

    notice:Notice;

    onClick:(notice:Notice)=>void;

}

export default function NoticeRow({

    notice,
    onClick

}:Props){
   

    return(

        <tr
            onClick={()=>onClick(notice)}
            className="cursor-pointer hover:bg-slate-50"
        >

            <td className="text-center">

                {notice.id}

            </td>

            <td>

                {notice.isNotice &&

                    <span className="mr-2 rounded bg-red-500 px-2 py-1 text-xs text-white">

                        공지

                    </span>

                }

                {notice.title}

            </td>

            <td className="text-center">

                {notice.writerName}

            </td>

            <td className="text-center">

                {notice.createdAt}

            </td>

            <td className="text-center">

                {notice.viewCount}

            </td>

        </tr>

    );

}