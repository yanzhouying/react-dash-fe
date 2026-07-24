//import { members } from "../mock/memberMock";
import type { Member } from "../../types/member";
/***
 * Table은 그리기만한다.
 */
interface MemberTableProps {

    members: Member[];

    onDetail: (member: Member) => void;

}

const MemberTable = ({
    members,
    onDetail
}: MemberTableProps) =>{

    return (

        <table className="w-full">

            <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">

                <tr>

                    <th className="w-24 px-4 py-3">번호</th>
                    <th className="w-40 px-4 py-3">닉네임</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="w-32 px-4 py-3">작성자</th>
                    <th className="w-36 px-4 py-3">작성일</th>
                    <th className="w-28 px-4 py-3">상태</th>

                  
                </tr>

            </thead>

            <tbody className="divide-y divide-slate-100 bg-white">
                {members.map((member, index) => (
                    <tr key={member.userId}>

                        <td className="px-4 py-4 text-slate-600">{index + 1}</td>

                        <td className="px-4 py-4">
                            <button
                                onClick={() => onDetail(member)}
                                
                                className="text-blue-600 hover:underline"
                            >
                                {member.nickname}
                            </button>
                        </td>

              
                      


                        <td className="px-4 py-4 text-slate-600">{member.email}</td>

                        <td className="px-4 py-4 text-slate-600">{member.roleCode}</td>

                        <td className="px-4 py-4 text-slate-600">{member.createdAt}</td>

                        <td className="px-4 py-4 ">

                            {member.isActive ? "사용" : "미사용"}

                        </td>

                    </tr>

                ))}

            </tbody>

        </table>

    );

}

export default MemberTable;