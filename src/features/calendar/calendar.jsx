import '../../styles/calendar.css'
import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const FILTERS = ["All events", "Important", "Not important", "Urgent"];

export function Calendar() {
    const [activeFilter, setActiveFilter] = useState(FILTERS[0]);
    const searchRef = useRef(null);

    // Keyboard shortcut: pressing Ctrl+K focuses the search input
    useEffect(() => {
        function handleKey(e) {
            if (e.ctrlKey && e.key.toLowerCase() === "k") {
                e.preventDefault();
                searchRef.current?.focus();
            }
        }

        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, []);

    const today = new Date();
    const viewDate = today; // más adelante será un estado para cambiar de mes

    const shortDate = { month: "short", day: "numeric", year: "numeric" };
    const firstDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1);
    const lastDay = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0);

    const todayMonth = today.toLocaleDateString("en-US", { month: "short" }).toUpperCase();
    const todayNumber = today.getDate();
    const monthTitle = viewDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    const monthRange = `${firstDay.toLocaleDateString("en-US", shortDate)} – ${lastDay.toLocaleDateString("en-US", shortDate)}`;

    return (
        <div className="calendar-view">
            <div className='calendar-header'>
                <div className='calendar-header-top-side'>
                    <h2 className='calendar-tittle'>Calendar</h2>
                    <label className="calendar-search-bar">
                        <Search size={16} strokeWidth={1.75} />
                        <input ref={searchRef} type="text" placeholder="Search" />
                        <kbd>Ctrl K</kbd>
                    </label>
                </div>

                <div className="calendar-filters">
                    {FILTERS.map((filter) => (
                        <button
                            key={filter}
                            className={`calendar-filter-btn ${activeFilter === filter ? "selected" : ""}`}
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            <div className='calendar-content'>
                <div className='calendar-head-display'>
                    <div className='calendar-head-display-today'>
                        <div className='today-badge'>
                            <span className='today-badge-month'>{todayMonth}</span>
                            <span className='today-badge-day'>{todayNumber}</span>
                        </div>

                        <div className='today-info'>
                            <h3 className='today-info-title'>{monthTitle}</h3>
                            <p className='today-info-range'>{monthRange}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}