import React, { useEffect, useState } from "react";
import { fetchEvents } from "../api/api";
import {Link} from "react-router-dom";

function EventList() {
    const [eventsPage, setEventsPage] = useState({ content: [], totalPages: 1, number: 0 });
    const [page, setPage] = useState(0);
    const [selectedEvent, setSelectedEvent] = useState(null);
    var pageSize =5;

    useEffect(() => {
        fetchEvents(page, pageSize).then(setEventsPage);
    }, [page]);

    return (
        <div>
            <h2>Network Events</h2>
            <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
                <thead style={{ backgroundColor: "#f2f2f2" }}>
                <tr>
                    <th>Id</th>
                    <th>Source IP</th>
                    <th>Destination IP</th>
                    <th>Protocol</th>
                    <th>Packet Size</th>
                    <th>Timestamp</th>
                </tr>
                </thead>
                <tbody>
                {eventsPage.content.map((event, idx) => (
                    <tr
                        key={idx}
                        style={{ cursor: "pointer" }}
                        onClick={() => setSelectedEvent(event)}
                    >
                        <td>
                            <Link to={`/events/${event.id}`} style={{ textDecoration: "none", color: "blue" }}>
                                {event.id}
                            </Link>
                        </td>
                        <td>{event.sourceIp}</td>
                        <td>{event.destinationIp}</td>
                        <td>{event.protocol}</td>
                        <td>{event.packetSize}</td>
                        <td>{new Date(event.timestamp).toLocaleString()}</td>
                    </tr>
                ))}
                </tbody>
            </table>
            {/* Pagination Controls */}
            <div style={{ margin: "12px 0" }}>
                <button disabled={page === 0} onClick={() => setPage(page - 1)}>
                    Prev
                </button>
                <span style={{ margin: "0 10px" }}>
          Page {eventsPage.number + 1} of {eventsPage.totalPages}
        </span>
                <button disabled={page + 1 >= eventsPage.totalPages} onClick={() => setPage(page + 1)}>
                    Next
                </button>
            </div>
            {/* Event Details */}
            {selectedEvent && (
                <div style={{ marginTop: "20px", padding: "10px", border: "1px solid #ccc" }}>
                    <h3>Event Details</h3>
                    <p><strong>Source IP:</strong> {selectedEvent.sourceIp}</p>
                    <p><strong>Destination IP:</strong> {selectedEvent.destinationIp}</p>
                    <p><strong>Protocol:</strong> {selectedEvent.protocol}</p>
                    <p><strong>Packet Size:</strong> {selectedEvent.packetSize}</p>
                    <p><strong>Timestamp:</strong> {new Date(selectedEvent.timestamp).toLocaleString()}</p>
                </div>
            )}
        </div>
    );
}

export default EventList;
