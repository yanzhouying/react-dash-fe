export const uploadMock = (
    file: File
): Promise<string> => {

    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.onload = () => {

            resolve(reader.result as string);

        };

        reader.onerror = () => {

            reject(new Error("업로드 실패"));

        };

        reader.readAsDataURL(file);

    });

};