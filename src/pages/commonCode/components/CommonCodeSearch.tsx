import type {
    CommonCodeSearchCondition
} from "../types/commonCode";


interface Props {


    search:
    CommonCodeSearchCondition;



    setSearch:
    (
        value:CommonCodeSearchCondition
    )=>void;



    onSearch:
    ()=>void;



    onReset:
    ()=>void;


}



export default function CommonCodeSearch({

    search,

    setSearch,

    onSearch,

    onReset


}:Props){



return (


<div
className="
border
rounded
p-4
mb-5
bg-gray-50
"
>


<div
className="
grid
grid-cols-4
gap-4
items-center
"
>



{/* 검색조건 */}

<select

className="border p-2"

value={search.searchType}

onChange={
e=>
setSearch({

...search,

searchType:
e.target.value as any

})

}

>

<option value="all">

전체

</option>


<option value="groupCode">

그룹코드

</option>


<option value="groupName">

그룹명

</option>


</select>





<input

className="
border
p-2
"

placeholder="검색어 입력"

value={search.keyword}

onChange={
e=>
setSearch({

...search,

keyword:e.target.value

})

}

/>





<select

className="border p-2"

value={search.useYn}

onChange={
e=>
setSearch({

...search,

useYn:
e.target.value as any

})

}

>


<option value="ALL">

전체

</option>


<option value="Y">

사용

</option>


<option value="N">

미사용

</option>


</select>





<div>


<button

className="
px-4
py-2
bg-blue-500
text-white
"

onClick={onSearch}

>

조회

</button>



<button

className="
ml-2
px-4
py-2
border
"

onClick={onReset}

>

초기화

</button>


</div>



</div>


</div>


)

}