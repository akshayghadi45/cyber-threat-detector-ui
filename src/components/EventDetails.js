// src/components/EventDetails.js
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function EventDetails() {
    const { id } = useParams();
    const [event, setEvent] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:8080/api/events/${id}`)
            .then(res => res.json())
            .then(data => setEvent(data))
            .catch(err => console.error(err));
    }, [id]);

    if (!event) return <p>Loading event details...</p>;

    return (
        <div>
            <h2>Event Details (ID: {event.id})</h2>
            <p><strong>Source IP:</strong> {event.sourceIp}</p>
            <p><strong>Destination IP:</strong> {event.destinationIp}</p>
            <p><strong>Protocol:</strong> {event.protocol}</p>
            <p><strong>Packet Size:</strong> {event.packetSize}</p>
            <p><strong>Timestamp:</strong> {new Date(event.timestamp).toLocaleString()}</p>

            <Link to="/">← Back to Events</Link>
        </div>
    );
}

export default EventDetails;
