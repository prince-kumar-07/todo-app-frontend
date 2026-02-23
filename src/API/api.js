import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL, 
  withCredentials: true,
});

export const apiCall = async ({
  method = "GET",
  url,
  data = null,
  params = null,
  headers = {},
}) => {
    // console.log(process.env.REACT_APP_API_URL+url)
  try {
    const response = await api({
      method,
      url,
      data,
      params,
      headers,
    });
    

    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Something went wrong" };
  }
};