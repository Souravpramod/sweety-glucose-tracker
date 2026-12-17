
const API_URL =
    import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function readingRequest(endpoint, options = {}) {
    let response;

    try {
        response = await fetch(`${API_URL}/readings${endpoint}`, {
            ...options,
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
        });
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
            data.message || 'Something went wrong.'
        );

        error.status = response.status;
        throw error;
    }

    return data;
}


export function fetchReadings() {
    return readingRequest('', {
        method: 'GET',
    });
}


export function addReading(readingData) {
    return readingRequest('', {
        method: 'POST',
        body: JSON.stringify(readingData),
    });
}


export function editReading(id, readingData) {
    return readingRequest(`/${id}`, {
        method: 'PUT',
        body: JSON.stringify(readingData),
    });
}


export function removeReading(id) {
    return readingRequest(`/${id}`, {
        method: 'DELETE',
    });
}
