import type { CommonCode } from "../types/commonCode";


interface Props {

 codes:CommonCode[];

 onEdit?:(code:CommonCode)=>void;

}


export default function CodeDetailTable({

codes,

onEdit

}:Props){


return (

<div className="border rounded">


<div className="p-3 font-bold">

상세 코드

</div>


<table className="w-full text-sm">


<thead className="bg-gray-100">

<tr>

<th>No</th>
<th>코드</th>
<th>코드명</th>
<th>정렬</th>
<th>사용</th>
<th></th>

</tr>

</thead>



<tbody>


{
codes.map((item,index)=>(

<tr key={item.id}>


<td>
{index+1}
</td>


<td>
{item.code}
</td>


<td>
{item.codeName}
</td>


<td>
{item.sortOrder}
</td>


<td>

{
item.useYn
?"사용"
:"미사용"
}

</td>


<td>

<button

onClick={()=>onEdit?.(item)}

className="text-blue-600"

>

수정

</button>

</td>



</tr>


))
}



</tbody>



</table>


</div>

)


}