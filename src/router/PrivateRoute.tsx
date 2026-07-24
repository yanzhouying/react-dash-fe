import { Navigate } from "react-router-dom";
import { useAuthStore } from "@/auth/store/authStore";
//import { isLogin } from "@/auth/utils";

interface Props {
    children: React.ReactNode;
}

const PrivateRoute = ({ children }: Props) => {

   const user = useAuthStore(state => state.user);

    if (!user) {

        return <Navigate to="/login" replace />;

    }

    return children;

    //차후 아래와같이 변경
    // const [loading, setLoading] = useState(true);

    // const [authenticated, setAuthenticated] = useState(false);

    // useEffect(() => {

    //     authService
    //         .getCurrentUser()
    //         .then(() => {

    //             setAuthenticated(true);

    //         })
    //         .catch(() => {

    //             setAuthenticated(false);

    //         })
    //         .finally(() => {

    //             setLoading(false);

    //         });

    // }, []);

    // if (loading) {

    //     return <>Loading...</>;

    // }

    // if (!authenticated) {

    //     return <Navigate to="/login" replace />;

    // }

    // return children;
    };

    export default PrivateRoute;