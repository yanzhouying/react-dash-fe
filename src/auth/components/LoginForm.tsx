import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

import * as authService from "../services/authService";


import { useAuthStore } from "../store/authStore";


import { useForm} from "@/hooks/useForm";
 

const LoginForm = () => {

    const {

        form,

        updateField

    } = useForm({

        userId: "usr3",

        password: "1"

    });
   

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const setUser = useAuthStore(

    state => state.setUser

    );

    const handleLogin = async () => {

        try {

            setLoading(true);

            setError("");

           const result  = await authService.login(

                form.userId,

                form.password

            );
console.log("setUser 완료");
            setUser(result);

            navigate("/");

            console.log("navigate 완료");

        } catch (e) {

            if (e instanceof Error) {

                setError(e.message);

            } else {

                setError("로그인에 실패했습니다.");

            }

        } finally {

            setLoading(false);

        }

    };

    return (

        <Card className="w-full max-w-sm">

            <CardHeader>

                <CardTitle>

                    로그인

                </CardTitle>

            </CardHeader>

            <CardContent className="space-y-5">

                <div className="space-y-2">

                    <Label>

                        아이디

                    </Label>

                    <Input

                        value={form.userId}

                        onChange={(e)=>updateField("userId", e.target.value)}

                        placeholder="아이디"

                    />

                </div>

                <div className="space-y-2">

                    <Label>

                        비밀번호

                    </Label>

                    <Input

                        type="password"

                        value={form.password}

                        onChange={(e)=>updateField("password", e.target.value)}

                        placeholder="비밀번호"

                    />

                </div>

                {

                    error && (

                        <p className="text-sm text-red-500">

                            {error}

                        </p>

                    )

                }

                <Button

                    className="w-full"

                    onClick={handleLogin}

                    disabled={loading}

                >

                    {

                        loading

                        ? "로그인 중..."

                        : "로그인"

                    }

                </Button>

            </CardContent>

        </Card>

    );

};

export default LoginForm;