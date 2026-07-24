

// import { NavLink } from "react-router-dom";
// import { menus } from "../../config/menu";
import SidebarLogo from "./SidebarLogo";
import SidebarMenu from "./SidebarMenu";
import { menus } from "../../constants/menus";
/***
 * React의 철학입니다.
 * 컴포넌트 하나는 하나의 역할만 한다. 
 * 
***/
import { useAuthStore } from "@/auth/store/authStore";
function Sidebar() {

    const loginInfo = useAuthStore(

        state => state.user

    );
console.log("loginInfo===========>"+loginInfo);
    const menuCodes = loginInfo?.menuCodes ?? [];

    //로그인한 사용자가 이 메뉴에 대한 권한을 가지고 있는가?
    const visibleMenus = menus.filter(

        menu => menuCodes.includes(menu.code)

    );

    console.log("user", loginInfo);
console.log("menuCodes", menuCodes);
console.log("menus", menus);


    return (

        <aside
            className="
                w-[72px]
                bg-slate-900
                text-white
            "
        >

            <SidebarLogo/>

            <SidebarMenu menus={visibleMenus}/>

        </aside>

    );

}

export default Sidebar;

// function Sidebar() {

//     return (

//         <aside className="w-[72px] bg-slate-900 text-white">

//             <div className="h-16 flex items-center justify-center font-bold border-b border-slate-700">
//                 LOGO
//             </div>

//             <nav>

//                 {menus.map((menu) => {
//                     // 변수에 넣어서 컴포넌트를 만듬
//                     const Icon = menu.icon;

//                     return (

//                        <NavLink to={menu.path}
//                             key={menu.title}
//                             className="h-16 flex flex-col justify-center items-center hover:bg-slate-800 cursor-pointer"
//                         >

//                             <Icon size={22} />

//                             <span className="text-xs mt-1">
//                                 {menu.title}
//                             </span>

//                            ...
// </NavLink>

//                     );

//                 })}

//             </nav>

//         </aside>

//     );

// }

// export default Sidebar;