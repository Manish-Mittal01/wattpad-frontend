import axios from "axios";
import { errorToast } from "@/utils/toastMessage";

// Function to attach access token to headers
const attachAccessToken = (config) => {
    const accessToken = JSON.parse(localStorage.getItem("user") || "{}")?.access_token;
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
};

// Function to handle auto logout
const logoutUser = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
};

export const runAxiosSetup = () => {
    const API_BASE_URL = import.meta.env.VITE_APP_API_BASE_URL || "";

    axios.defaults.baseURL = API_BASE_URL;
    axios.defaults.timeout = 30000;
    axios.defaults.headers = {
        "Content-Type": "application/json",
    };

    axios.interceptors.request.use(attachAccessToken, (error) => {
        console.error("Request error:", error);
        errorToast(error.message);
        return Promise.reject(error);
    });

    axios.interceptors.response.use(
        (response) => response,
        async (error) => {
            console.log("error", error)
            const { config, response = {} } = error;
            const { status } = response;
            const originalRequest = config;

            // if (status === 403) {
            //     window.location.href = "/permission-denied";
            // }
            if (status === 401) {
                logoutUser();
            }

            const customError = {
                message: error?.response?.data?.message,
                status: error?.response?.data?.status,
                success: error?.response?.data?.success,
            }

            return Promise.reject(error);
        },
    );
}
