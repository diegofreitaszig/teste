import axios, { AxiosInstance } from "axios";

export default class RefreshCredentialsApi {
  private readonly client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: import.meta.env.VITE_NEW_URL,
    });
  }

  public async refresh (caller: string) {
    console.log("caller", caller);
    
    const refreshToken = localStorage.getItem("refresh_token");

    if (!refreshToken) {
      localStorage.clear();
      localStorage.setItem("cameFromRefresh", "true");
      window.location.href = "/";
    }

    await this.client
      .post(`/auth/refresh`, {
        refresh_token: refreshToken,
      })
      .then((res) => {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("refresh_token", res.data.refreshToken);
      })
      .catch((err) => {
        localStorage.clear();
        localStorage.setItem("cameFromRefresh", "true");
        window.location.href = "/";
      });
  };
}

export const refreshApi = new RefreshCredentialsApi();