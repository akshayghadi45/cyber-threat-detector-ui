const API_BASE = "http://localhost:8080/api";

// export async function fetchEvents(){
//     const response = await fetch(`${API_BASE}/events`);
//     return response.json();
// }

export async function fetchAlerts(){
    const response = await fetch(`${API_BASE}/alerts`);
    return response.json();
}

export async function fetchEvents(page = 0, size = 5) {
    const res = await fetch(`http://localhost:8080/api/events/paged?page=${page}&size=${size}`);
    return res.json(); // will be a Page object: {content, totalElements, number, totalPages, ...}
}
