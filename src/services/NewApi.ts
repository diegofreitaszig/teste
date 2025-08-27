import BaseApi from "./BaseApi";

const NewApi = new BaseApi(import.meta.env.VITE_NEW_URL).client;
export default NewApi;
