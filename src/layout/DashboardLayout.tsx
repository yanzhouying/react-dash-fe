import Header from "./Header/Header";
import Sidebar from "./Sidebar/Sidebar";
import { Outlet } from "react-router-dom";


function DashboardLayout() {

    return (

        <div className="flex h-screen">

            <Sidebar />

            <div className="flex-1 flex flex-col">

                <Header />

                <main className="flex-1 bg-slate-100 p-2">

                    <Outlet />

                </main>

            </div>

        </div>

    );

}

export default DashboardLayout;