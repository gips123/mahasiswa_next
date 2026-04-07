import axiosInstance from "@/lib/axios";

type QueryValue = string | number | boolean | null | undefined;
type QueryParams = Record<string, QueryValue>;

export async function httpGet<T>(url: string, params?: QueryParams): Promise<T> {
  const response = await axiosInstance.get<T>(url, { params });
  return response.data;
}

export async function httpPost<TBody, TResponse>(
  url: string,
  body: TBody,
): Promise<TResponse> {
  const response = await axiosInstance.post<TResponse>(url, body);
  return response.data;
}

export async function httpPut<TBody, TResponse>(
  url: string,
  body: TBody,
): Promise<TResponse> {
  const response = await axiosInstance.put<TResponse>(url, body);
  return response.data;
}

export async function httpDelete<T>(url: string): Promise<T> {
  const response = await axiosInstance.delete<T>(url);
  return response.data;
}
