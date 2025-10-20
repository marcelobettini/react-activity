import { useState } from 'react'
import './Sidebar.css'

export default function Sidebar() {
    const [isExpanded, setIsExpanded] = useState(false)

    return (
        <nav className='nav'>
            <button onClick={() => setIsExpanded(!isExpanded)}
                style={{ backgroundColor: isExpanded ? 'rgb(81, 81, 81)' : undefined }}>
                Overview
                <span className={`indicator ${!isExpanded ? 'right' : null}`}>
                    &#9650;
                </span>
            </button>

            {isExpanded && (
                <ul>
                    <li>Section 1</li>
                    <li>Section 2</li>
                    <li>Section 3</li>
                </ul>
            )}
        </nav>
    )
}
