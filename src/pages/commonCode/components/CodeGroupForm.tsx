import type { CodeGroup } from "../types/commonCode";


interface Props {

form:CodeGroup;

updateField:
(
key:keyof CodeGroup,
value:any
)=>void;


onSave:()=>void;

onCancel:()=>void;


}



export default function CodeGroupForm({

form,

updateField,

onSave,

onCancel

}:Props){



return (

<div className="border p-5 rounded">


<h2 className="font-bold mb-4">

그룹코드 등록

</h2>



<label>
그룹코드
</label>


<input

className="border p-2 w-full"

value={form.groupCode}

onChange={
e=>
updateField(
"groupCode",
e.target.value
)
}

/>



<label>
그룹명
</label>


<input

className="border p-2 w-full"

value={form.groupName}

onChange={
e=>
updateField(
"groupName",
e.target.value
)
}

/>



<label>
설명
</label>


<textarea

className="border p-2 w-full"

value={form.description}

onChange={
e=>
updateField(
"description",
e.target.value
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




<div className="mt-4">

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