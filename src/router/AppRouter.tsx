import {
    BrowserRouter,
    Navigate,
    Route,
    Routes
} from "react-router-dom";

import DashboardLayout from "../layout/DashboardLayout";

import PrivateRoute from "./PrivateRoute";

import { LoginPage } from "@/auth";

import Dashboard1Page from "../pages/Dashboard1/Dashboard1Page";
import MemberPage from "../pages/member/MemberPage";
import ChartPage from "../pages/Dashboard2/Dashboard2Page";
import NoticePage from "../pages/Notice/NoticePage";
import NoticeForm from "../pages/Notice/components/NoticeForm/NoticeForm";
import RolePage from "../pages/Setting/role/RolePage";
import { ChatPage } from "../pages/chat/ChatPage";

function AppRouter() {

    return (

        <BrowserRouter>

            <Routes>

                {/* 로그인 */}

                <Route

                    path="/"

                    element={<Navigate to="/login" replace />}

                />

                <Route

                    path="/login"

                    element={<LoginPage />}

                />

                {/* 인증이 필요한 영역 */}

                <Route

                    path="/"

                    element={

                        <PrivateRoute>

                            <DashboardLayout />

                        </PrivateRoute>

                    }

                >

                    <Route

                        index

                        element={<Dashboard1Page />}

                    />

                    <Route

                        path="member"

                        element={<MemberPage />}

                    />

                    <Route

                        path="chart"

                        element={<ChartPage />}

                    />


                     {/* 공지목록 */}
                    <Route
                        path="notice"
                        element={<NoticePage />}
                    />

                    {/* 공지등록 */}
                    <Route
                        path="notice/create"
                        element={  <NoticeForm /> }
                    />

                    {/* 공지상세 */}
                    <Route
                        path="notice/:id"
                        element={<NoticeForm />}
                    />

                    <Route

                        path="role"

                        element={<RolePage />}

                    />
                    {/* AI 챗봇 */}
                    <Route
                        path="chat"
                        element={<ChatPage />}
                    />

                </Route>

                {/* 없는 주소 */}

                <Route

                    path="*"

                    element={<Navigate to="/login" replace />}

                />

            </Routes>

        </BrowserRouter>

    );

}

export default AppRouter;