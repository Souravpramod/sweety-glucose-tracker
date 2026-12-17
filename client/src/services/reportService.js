
const API_URL =
    import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export async function fetchReports(date) {
    let response;

    try {
        response = await fetch(
            `${API_URL}/reports?date=${encodeURIComponent(date)}`,
            {
                method: 'GET',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );
    } catch {
        throw new Error(
            'Unable to connect to the server. Please try again.'
        );
    }

    let data;

    try {
        data = await response.json();
    } catch {
        throw new Error('The server returned an invalid response.');
    }

    if (!response.ok) {
        const error = new Error(
            data.message || 'Unable to fetch reports.'
        );

        error.status = response.status;
        throw error;
    }

    return data;
}
