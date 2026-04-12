import { apiUrls } from "./apiURL";
import ApiInstance from "./axiosInstance";

export const postAPI = async (url, payload) => {
  try {
    const response = await ApiInstance.post(url, payload);
    return response.data;
  } catch (error) {
    console.error("API Error:", error);

    // Return backend error payload if available
    if (error.response && error.response.data) {
      return error.response.data;
    }

    // Fallback for network or unexpected errors
    return { status: 500, success: false, message: error.message };
  }
};

export const getAPI = async (url) => {
  try {
    const response = await ApiInstance.get(url);
    return response.data;
  } catch (error) {
    console.error("API Error:", error);

    // Return backend error payload if available
    if (error.response && error.response.data) {
      return error.response.data;
    }

    // Fallback for network or unexpected errors
    return { status: 500, success: false, message: error.message };
  }
};

export const signUpUser = (obj) => postAPI(apiUrls.registration, obj);
export const loginUserAPI = (obj) => postAPI(apiUrls.login, obj);
export const categorySettingsAPI = (obj) =>
  postAPI(`settings/${apiUrls.categorySettings}`, obj);
export const getCategoriesAPI = (url) => getAPI(url);
export const addExpenses = (obj) =>
  postAPI(`transaction/${apiUrls.expenses}`, obj);
export const getDashboardData = (url) => getAPI(url);
