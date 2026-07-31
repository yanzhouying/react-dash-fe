/**
 * 
 */

import { useSearchStore} from "../../stores/searchStore";

function DashboardPage() {

   const { keyword} = useSearchStore();

    return (

        <div>

            <h1 className="text-2xl font-bold">

                Dashboard

            </h1>

            <div className="mt-5">

                현재 검색어

            </div>

            <div className="text-blue-600 text-xl">

                {keyword}

            </div>

        </div>

    );

}

export default DashboardPage;