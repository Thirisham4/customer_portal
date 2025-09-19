export interface LoginRequest {
  CUSTOMER_ID: string;
  PASSWORD: string;
}

export interface LoginResponse {
  message: string;
  token?: string;
  customerId?: string;
  raw: any;
}

export interface User {
  customerId: string;
  token: string;
}