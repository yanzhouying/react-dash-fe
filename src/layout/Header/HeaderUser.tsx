import { User, ChevronDown } from "lucide-react";
import Dropdown from "@/components/Common/Dropdown";
import { useNavigate } from "react-router-dom";
import { logout } from "@/auth/utils";
const userMenus = [
    {
        title: "내 정보",
        action: "profile"
    },
    {
        title: "비밀번호 변경",
        action: "password"
    },
    {
        title: "로그아웃",
        action: "logout",
        danger: true
    }
];

import { useAuthStore } from "@/auth/store/authStore";


    

const HeaderUser=()=> {

    const navigate = useNavigate();

    const handleLogout = () => {
        //authService.logout();
        logout();

        navigate("/login");

    };
    const handleMenuClick = (action: string) => {

        switch (action) {

            case "profile":
                navigate("/my-info");
                console.log("내 정보");
                break;

            case "password":
                navigate("/change-password");
                console.log("비밀번호 변경");
                break;

            case "logout":
                console.log("로그아웃");
                handleLogout();
                
                break;

        }

    };


    const loginInfo = useAuthStore(

        state => state.user

    );

    return (

        <Dropdown

            trigger={

                <button
                
                    className="
                        flex
                        items-center
                        gap-2
                        px-3
                        h-10
                        rounded-lg
                        hover:bg-slate-100
                        whitespace-nowrap
                    "
                >

                    <User size={18} />

                    <span>{loginInfo?.roleCode} : {loginInfo?.userName}</span>

                    <ChevronDown size={16} />

                </button>

            }

        >

            <div className="w-48 py-2">

                {userMenus.map((menu) => (

                    <button
                        key={menu.action}
                        onClick={() => handleMenuClick(menu.action)}
                        className={`
                            w-full
                            px-4
                            py-2
                            text-left
                            hover:bg-slate-100
                            ${menu.danger ? "text-red-500 hover:bg-red-50" : ""}
                        `}
                    >

                        {menu.title}

                    </button>

                ))}

            </div>

        </Dropdown>

    );

}

export default HeaderUser;