import BaseApi from "./BaseApi";

const importLambda = new BaseApi(import.meta.env.VITE_IMPORT_LAMBDA).client;
export default importLambda;
