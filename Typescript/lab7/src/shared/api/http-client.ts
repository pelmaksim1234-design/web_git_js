export class HttpError extends Error {
  public readonly status: number
  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

export async function httpGet<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new HttpError(`Request failed (${response.status})`, response.status)
  }
  return response.json() as Promise<T>
}
