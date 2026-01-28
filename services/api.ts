const API_URL = 'http://localhost:5224/api/v1';

interface FetcherOptions extends RequestInit {
    headers?: Record<string, string>;
}

export const fetcher = async <T = any>(url: string, options: FetcherOptions = {}): Promise<T> => {
    const isServer = typeof window === 'undefined';
    const token = !isServer ? localStorage.getItem('token') : null;

    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...options.headers,
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${url}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'API Error' }));
        throw new Error(error.message || 'Something went wrong');
    }

    return response.json();
};
