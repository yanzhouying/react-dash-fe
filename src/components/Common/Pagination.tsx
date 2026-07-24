interface Props {

    page:number;

    totalCount:number;

    pageSize:number;

    onPageChange:(page:number)=>void;

}


const Pagination = ({
    page,
    totalCount,
    pageSize,
    onPageChange

}:Props)=>{


    const totalPage =
        Math.ceil(totalCount / pageSize);


    // 한번에 보여줄 페이지 개수
    const PAGE_GROUP_SIZE = 5;


    const startPage =
        Math.floor(
            (page - 1) / PAGE_GROUP_SIZE
        )
        * PAGE_GROUP_SIZE
        + 1;


    const endPage =
        Math.min(
            startPage + PAGE_GROUP_SIZE - 1,
            totalPage
        );



    const pages = [];


    for(
        let i=startPage;
        i<=endPage;
        i++
    ){

        pages.push(i);

    }



    return (

        <div className="flex gap-2 p-4">


            {/* 이전 그룹 */}
            <button
                disabled={startPage === 1}
                onClick={()=>{
                    onPageChange(startPage - 1)
                }}
            >
                {"◀"}
            </button>



            {
                pages.map(pageNumber=>(

                    <button

                        key={pageNumber}

                        onClick={()=>{
                            onPageChange(pageNumber)
                        }}

                        className={
                            page === pageNumber
                            ?
                            "font-bold underline"
                            :
                            ""
                        }

                    >

                        {pageNumber}

                    </button>

                ))
            }



            {/* 다음 그룹 */}
            <button

                disabled={
                    endPage === totalPage
                }

                onClick={()=>{

                    onPageChange(endPage + 1)

                }}

            >

                {"▶"}

            </button>


        </div>

    )

}


export default Pagination;