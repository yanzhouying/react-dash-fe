import { uploadMock } from "../mock/uploadMock";

export const uploadPhoto = async (
    file: File
): Promise<string> => {

    //추후:
    // const formData = new FormData();

    // formData.append("file", file);

    // const { data } = await axios.post(
    //     "/upload",
    //     formData
    // );

    // return data.url;
    return uploadMock(file);

};