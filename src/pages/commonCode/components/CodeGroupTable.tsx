import type { CodeGroup } from "../types/commonCode";


interface Props {

    groups: CodeGroup[];

    selectedCode?: string;

    onSelect:(group:CodeGroup)=>void;

}


export default function CodeGroupTable({
    groups,
    selectedCode,
    onSelect

}:Props){


return (

<div className="border rounded">

    <div className="p-3 font-bold">
        코드 그룹
    </div>


    <table className="w-full text-sm">

    <thead className="bg-gray-100">

    <tr>
        <th>No</th>
        <th>그룹코드</th>
        <th>그룹명</th>
    </tr>

    </thead>


    <tbody>

    {
    groups.map((item,index)=>(

    <tr

    key={item.id}

    onClick={()=>
        onSelect(item)
    }

    className={`
        cursor-pointer
        ${
        selectedCode===item.groupCode
        ?"bg-blue-100"
        :""
        }
    `}

    >

        <td>{index+1}</td>

        <td>
            {item.groupCode}
        </td>

        <td>
            {item.groupName}
        </td>


    </tr>

    ))
    }


    </tbody>

    </table>


</div>


)

}