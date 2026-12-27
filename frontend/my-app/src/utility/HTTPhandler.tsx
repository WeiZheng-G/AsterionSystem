interface RequestConfig {
    url: string;
    method: string;
    headers?: Record<string, string>;
    body?: object | FormData;
}

interface API_Respoonse<T> {
    success: boolean;
    data?: T;
    error?: string;
}

export default async function sendRequest<T>(config: RequestConfig): Promise<API_Respoonse<T>> {

    try {

        const isFormData = config.body instanceof FormData;

        const response = await fetch(config.url, {
            method: config.method,
            headers: isFormData
                ? config.headers
                : {
                    "Content-Type": "application/json",
                    ...config.headers
                },
            body: config.body === undefined
                ? undefined
                : isFormData
                    ? config.body
                    : JSON.stringify(config.body)
        })

        if (!response.ok) {
            return {
                success: false,
                error: `HTTP error: ${response.status}`
            };
        }

        const data = await response.json();

        return {
            success: true,
            data: data
        };

    } catch (error) {
        return {
            success: false,
            error: error instanceof Error
                ? error.message
                : "Unknown error"
        };
    }
}