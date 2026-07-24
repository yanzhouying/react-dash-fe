import type { Role } from "../../types/role";

interface Props{

    roles:Role[];

    onDetail:(role:Role)=>void;

}

const RoleTable=({

    roles,

    onDetail

}:Props)=>{

    return(

        <table className="w-full">

            <thead>

                <tr
                    className="
                        border-b
                        bg-slate-50
                    "
                >

                    <th className="p-3">권한코드</th>

                    <th className="p-3">권한명</th>

                    <th className="p-3">설명</th>

                    <th className="p-3">사용</th>

                    <th className="p-3">등록일</th>

                </tr>

            </thead>

            <tbody>

                {roles.map(role=>(

                    <tr

                        key={role.id}

                        onClick={()=>onDetail(role)}

                        className="
                            border-b
                            hover:bg-slate-50
                            cursor-pointer
                        "

                    >

                        <td className="p-3">

                            {role.roleCode}

                        </td>

                        <td className="p-3">

                            {role.description}

                        </td>

                        <td className="p-3">

                            {role.isActive
                                ? "사용"
                                : "미사용"}

                        </td>

                        <td className="p-3">

                            {role.createdAt}

                        </td>

                    </tr>

                ))}

            </tbody>

        </table>

    );

}

export default RoleTable;