import BaseApi from "./BaseApi";

const ticketTransferApi = new BaseApi(import.meta.env.VITE_MARKETPLACE_TICKET_SERVICE_URL).client;
export default ticketTransferApi;
