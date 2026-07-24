interface Props {
    page:number;
    totalCount:number;
    pageSize:number;
    onChange:(page:number)=>void;
}


const Pagination = ({
    page,
    totalCount,
    pageSize,
    onChange
}:Props)=>{


    const totalPage = Math.ceil(
        totalCount / pageSize
    );


    return (

        <div className="flex gap-2 p-4">


            {
                Array.from({
                    length: totalPage
                })
                .map((_,index)=>{

                    const pageNumber = index + 1;


                    return (

                        <button
                            key={pageNumber}
                            onClick={()=>{
                                onChange(pageNumber)
                            }}
                            className={
                                page === pageNumber
                                ? "font-bold underline"
                                : ""
                            }
                        >

                            {pageNumber}

                        </button>

                    )

                })
            }


        </div>

    )

}


export default Pagination;