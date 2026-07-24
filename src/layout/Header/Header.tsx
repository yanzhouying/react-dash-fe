import HeaderTitle from "./HeaderTitle";
import HeaderSearch from "./HeaderSearch";
import HeaderNotification from "./HeaderNotification";
import HeaderUser from "./HeaderUser";

function Header() {

    return (
        <header className="h-16 border-b bg-white flex items-center justify-between px-6">

            <HeaderTitle />

            <div className="flex items-center gap-4">
                <HeaderSearch />
                <HeaderNotification />
                <HeaderUser />
            </div>

        </header>
    );

}

export default Header;