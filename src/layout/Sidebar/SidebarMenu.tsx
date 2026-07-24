import { NavLink } from "react-router-dom";
import type { MenuInfo } from "@/constants/menus";
//import { useState } from "react";
/***
 * React 철학
 * 컴포넌트는 데이터를 직접 가지지 말고, 부모에게 받아서 그리는 것이 이상적이다.
 * isActive React Router가 만든 컴포넌트 내부에서 const isActive = 현재URL === props.to; 동작한다.그래서 활성화됐다고 알려준거다.
 * 즉 React Router가 콜백 함수에 전달해 주는 값입니다.
 * 
 * JSX가 30줄 넘어간다면 SidebarMenuItem 분리하여 아래처럼 구분한다.
 * SidebarMenu 반복담당
 * SidebarMenuItem 메뉴하나 그리기 담당
 */
type Props = {
     menus: MenuInfo[];
};
function SidebarMenu({menus}:Props) {
 //const [isActive]= useState(false);
    return (

        <nav>

            {menus.map((menu) => {

                const Icon = menu.icon;

                return (

                <NavLink  key={menu.path} to={menu.path} >
                    {({ isActive }) =>(                    
                        <div
                        className={`
                                h-16
                                flex
                                flex-col
                                justify-center
                                items-center
                                transition-colors
                                ${isActive
                                    ? "bg-slate-700 text-cyan-400"
                                    : "hover:bg-slate-800"}
                                `}
                        >
                            <Icon  size={isActive ? 24 : 22}/>

                            <span className="text-xs mt-1">
                                {menu.shortTitle}
                            </span>

                        </div>
                    )}
                </NavLink>
                );

            })}

        </nav>

    );

}

export default SidebarMenu;