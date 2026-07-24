import { menus } from "../../constants/menus";
import { useLocation } from "react-router-dom";

function HeaderTitle() {

    const location = useLocation();

    const currentMenu = menus.find(
        menu => menu.path === location.pathname
    );

    return (

        <div className="font-semibold text-lg">

            {currentMenu?.title ?? "대시보드"}

        </div>

    );

}

export default HeaderTitle;