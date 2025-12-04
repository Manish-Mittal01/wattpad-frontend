import axios from "axios";
import { store } from "@/redux/store";
import { errorToast } from "@/utils/toastMessage";

export const handleThunkRequest = async (
    method = () => { },
    request = {},
    showToastError = true,
    onError = () => { },
) => {
    try {
        const response = await store.dispatch(method(request)).unwrap();
        console.log("api response", response);
        if (response && response?.statusCode?.toString()?.startsWith(2)) {
            return response;
        } else {
            throw new Error(response);
        }
    } catch (error) {
        console.log("error", error);
        const errorMessage = error?.response?.data?.error_message || error?.message || error;
        onError({ status: error?.response?.status, message: errorMessage });

        if (showToastError) {
            errorToast(errorMessage);
        }
        return {};
    }
}

export const handleApiRequest = async (
    endpoint = () => { },
    method = "get",
    request = {},
    showToastError = true,
    onError = () => { },
) => {
    try {
        const response = await axios[method](endpoint, request);
        console.log("api response", response);
        if (response && response?.data) {
            return response;
        } else {
            throw new Error(response);
        }
    } catch (error) {
        console.log("error", error);
        const errorMessage = error?.response?.data?.error_message || error?.message || error;
        onError({ status: error?.response?.status, message: errorMessage });

        if (showToastError) {
            errorToast(errorMessage);
        }
        return {};
    }
}