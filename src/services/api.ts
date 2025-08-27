import BaseApi from "./BaseApi";

const api = new BaseApi(import.meta.env.VITE_URL).client;
export default api;
