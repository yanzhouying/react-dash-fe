/**
 * 초기 비밀번호 생성
 * (Mock용)
 * 실제 REST에서는 서버에서 생성
 */
export const generatePassword = (
    length = 10
): string => {

    const chars =
        "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";

    let password = "";

    for (let i = 0; i < length; i++) {

        password += chars[
            Math.floor(
                Math.random() * chars.length
            )
        ];

    }

    return password;

};