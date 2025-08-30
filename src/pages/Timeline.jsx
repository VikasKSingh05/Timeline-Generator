import { Chrono } from 'react-chrono';
import prebuiltTimelines from '../components/Items.jsx';
import React, { useState } from 'react';

function Timeline() {
    const timelineKeys = Object.keys(prebuiltTimelines).filter(key => prebuiltTimelines[key].length > 0);
    const [selected, setSelected] = useState(timelineKeys[0]);
    const items = prebuiltTimelines[selected];

    return (
        <>
            <div className='m-5 flex items-center justify-center'>
                <label htmlFor="timeline-select" style={{ marginRight: 8 }}>Choose a timeline:</label>
                <select
                    id="timeline-select"
                    value={selected}
                    onChange={e => setSelected(e.target.value)}
                className='border border-gray-600 rounded p-2'>
                    {timelineKeys.map(key => (
                        <option key={key} value={key}>
                            {key.charAt(0).toUpperCase() + key.slice(1)}
                        </option>
                    ))}
                </select>
            </div>
            <Chrono
                items={items}
                mode="VERTICAL_ALTERNATING"
                theme={{
                    primary: "#F77648",
                    secondary: "#F77648",
                    cardBgColor: "#f8fafc",
                    cardTitleColor: "#1e293b",
                    titleColor: "#FF7A49",
                    titleColorActive: "#f8fafc",
                }}
                cardTitleStyle={{ fontWeight: 'bold', fontSize: '6.5rem' }}
                cardSubtitleStyle={{ fontWeight: '600', fontSize: '1.1rem' }}
                cardDetailedTextStyle={{ fontWeight: '500', fontSize: '1rem' }}
            />
        </>
    );
}
export default Timeline;