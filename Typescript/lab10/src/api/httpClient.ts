export class HttpError extends Error {
  constructor(message: string, readonly status?: number) {
    super(message)
  }
}

const apiUrl = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '')
  ?? 'https://dummyjson.com'

export function getAccessToken(): string | null {
  return localStorage.getItem('study-planner-access-token')
}

export function setAccessToken(token: string | null) {
  if (token) localStorage.setItem('study-planner-access-token', token)
  else localStorage.removeItem('study-planner-access-token')
}

export async function httpRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  let response: Response
  const token = getAccessToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }
  if (options.headers instanceof Headers) {
    options.headers.forEach((value, key) => {
      headers[key] = value
    })
  } else if (Array.isArray(options.headers)) {
    options.headers.forEach(([key, value]) => {
      headers[key] = value
    })
  } else if (options.headers) {
    Object.assign(headers, options.headers)
  }
  if (token) headers.Authorization = `Bearer ${token}`

  try {
    response = await fetch(`${apiUrl}${path}`, {
      ...options,
      headers,
    })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error
    throw new HttpError('Не вдалося підключитися до сервера.')
  }

  if (!response.ok) {
    let message = `Запит завершився помилкою (${response.status}).`
    try {
      const body = await response.json() as { message?: string }
      if (body.message) message = body.message
    } catch {
      // The status code is enough when the response has no JSON body.
    }
    throw new HttpError(message, response.status)
  }

  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}
