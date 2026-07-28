import type { CommonCode } from "../types/commonCode";


interface Props {


form:CommonCode;


updateField:
(
key:keyof CommonCode,
value:any
)=>void;


onSave:()=>void;


onCancel:()=>void;


}



export default function CodeDetailForm({

form,

updateField,

onSave,

onCancel


}:Props){


return (

<div className="border p-5">


<h2 className="font-bold">

상세코드 등록

</h2>


<input

placeholder="코드"

className="border p-2 w-full"

value={form.code}

onChange={
e=>
updateField(
"code",
e.target.value
)
}

/>



<input

placeholder="코드명"

className="border p-2 w-full"

value={form.codeName}

onChange={
e=>
updateField(
"codeName",
e.target.value
)
}

/>



<input

type="number"

placeholder="정렬순서"

className="border p-2 w-full"

value={form.sortOrder}

onChange={
e=>
updateField(
"sortOrder",
Number(e.target.value)
)
}

/>



<label>

<input

type="checkbox"

checked={form.useYn}

onChange={
e=>
updateField(
"useYn",
e.target.checked
)
}

/>

사용

</label>



<div>

<button onClick={onSave}>
저장
</button>


<button onClick={onCancel}>
취소
</button>

</div>


</div>


)


}