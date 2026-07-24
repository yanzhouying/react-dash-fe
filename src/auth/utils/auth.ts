

 const LOGIN_KEY = "LOGIN";

// export const login = () => {
//     sessionStorage.setItem(LOGIN_KEY, "Y");
// };

export const logout = () => {
    sessionStorage.removeItem(LOGIN_KEY);
};

// export const isLogin = () => {
//     return sessionStorage.getItem(LOGIN_KEY) === "Y";
// };