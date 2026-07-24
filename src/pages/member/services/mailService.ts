export const sendWelcomeMail = (
    email: string,
    password: string
) => {

    alert(`
회원등록 완료

메일 : ${email}

초기 비밀번호

${password}
`);

    console.log("===== Mock Mail =====");
    console.log("To :", email);
    console.log("Password :", password);
};