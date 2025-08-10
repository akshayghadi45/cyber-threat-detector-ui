import React, { useEffect, useState } from "react";
import { fetchAlerts } from "../api/api";

function AlertList() {
    const [alerts, setAlerts] = useState([]);

    useEffect(() => {
        fetchAlerts().then(setAlerts);
    }, []);

    return (
        <div>
            <h2>Anomaly Alerts</h2>
            <ul>
                {alerts.map(alert => (
                    <li key={alert.id}>
                        <strong>{alert.alertType}</strong> | Event ID: {alert.eventId} | {alert.description} | {new Date(alert.detectedAt).toLocaleString()}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default AlertList;
