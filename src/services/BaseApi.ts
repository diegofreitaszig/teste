import axios, { AxiosInstance } from "axios";
import RefreshCredentialsApi, { refreshApi } from "./RefreshApi";

export default class BaseApi {
  public readonly client: AxiosInstance;
  private refreshApi: RefreshCredentialsApi = refreshApi;
  static failedQueue = [];
  static isRefreshing = false;
  static isRedirecting = false;
  
  // CancelTokenSource para cancelar requisições em andamento
  private static cancelTokenSource = axios.CancelToken.source();
  
  // Array para rastrear todas as instâncias
  private static instances: BaseApi[] = [];

  constructor(private readonly baseUrl: string) {
    this.baseUrl = baseUrl;
    this.client = axios.create({
      baseURL: this.baseUrl,
    });

    // Registrar esta instância
    BaseApi.instances.push(this);

    this.initializeInterceptors();
  }

  private processQueue = (error?: Error) => {
    BaseApi.failedQueue.forEach(({ resolve, reject }) => {
      if (error) {
        reject(error);
      } else {
        resolve();
      }
    });

    BaseApi.failedQueue = [];
  };

  // Método para cancelar todas as requisições pendentes
  private static cancelAllPendingRequests() {
    // Cancelar todas as requisições em andamento
    BaseApi.cancelTokenSource.cancel("Authentication redirect - cancelling pending requests");
    
    // Criar um novo CancelTokenSource para futuras requisições
    BaseApi.cancelTokenSource = axios.CancelToken.source();
    
    // Limpar a queue de requisições falhadas
    BaseApi.failedQueue = [];
  }

  // Método para verificar se devemos processar o erro
  private static shouldProcessError(): boolean {
    return !BaseApi.isRedirecting;
  }

  private initializeInterceptors() {
    this.client.interceptors.request.use((config) => {
      // Adicionar CancelToken para todas as requisições
      config.cancelToken = BaseApi.cancelTokenSource.token;
      config.headers.Authorization = `Bearer ${localStorage.getItem("token")}`;
      return config;
    });

    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        // Se já estamos redirecionando, não processar mais erros
        if (!BaseApi.shouldProcessError()) {
          return Promise.reject(new Error("Request cancelled due to authentication redirect"));
        }

        // Se a requisição foi cancelada, não processar
        if (axios.isCancel(error)) {
          return Promise.reject(new Error("Request was cancelled"));
        }

        const originalRequest = error.config;
        const codesWhenUserIsTryingToLogin = [
          "INVALID_CREDENTIALS",
          "INVALID_TOKEN",
        ];

        if (
          error.response?.status === 401 &&
          !originalRequest._retry &&
          !codesWhenUserIsTryingToLogin.includes(error.response?.data.code)
        ) {
          if (BaseApi.isRefreshing) {
            return new Promise((resolve, reject) => {
              BaseApi.failedQueue.push({ resolve, reject });
            })
              .then(() => {
                // Verificar novamente se não estamos redirecionando
                if (!BaseApi.shouldProcessError()) {
                  return Promise.reject(new Error("Request cancelled due to authentication redirect"));
                }
                originalRequest._retry = true;
                return this.client.request(originalRequest);
              })
              .catch((err) => Promise.reject(err));
          }

          originalRequest._retry = true;
          BaseApi.isRefreshing = true;

          try {
            await this.refreshApi.refresh(this.baseUrl);
            this.processQueue();

            // Verificar se ainda devemos processar após o refresh
            if (!BaseApi.shouldProcessError()) {
              return Promise.reject(new Error("Request cancelled due to authentication redirect"));
            }

            return this.client.request(originalRequest);
          } catch (err) {
            this.processQueue(err);

            if (!BaseApi.isRedirecting) {
              BaseApi.isRedirecting = true;
              
              // Cancelar todas as requisições pendentes antes do redirect
              BaseApi.cancelAllPendingRequests();
              
              // Limpar storage
              localStorage.clear();
              
              // Fazer o redirect após um pequeno delay para garantir que o cancelamento foi processado
              setTimeout(() => {
                window.location.replace("/sign-in");
              }, 100);
            }
            return Promise.reject(err);
          } finally {
            BaseApi.isRefreshing = false;
          }
        }

        return Promise.reject(error);
      }
    );
  }

  // Método público para verificar se estamos redirecionando
  public static isRedirectingInProgress(): boolean {
    return BaseApi.isRedirecting;
  }

  // Método para resetar o estado (útil para testes ou casos especiais)
  public static resetState() {
    BaseApi.isRefreshing = false;
    BaseApi.isRedirecting = false;
    BaseApi.failedQueue = [];
    BaseApi.cancelAllPendingRequests();
  }
}
