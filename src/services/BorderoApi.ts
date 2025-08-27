import BaseApi from "./BaseApi";

const borderoApi = new BaseApi(import.meta.env.VITE_FINANCIAL_API).client;
export default borderoApi;
