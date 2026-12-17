// Styles aplyed on "styles/app.css"
import { Calendar } from '../features/calendar/calendar'
import { Home } from '../features/home/home'

const PAGES = {
    calendar: Calendar,
    home: Home,
};

export function MainView( { activePage }) {
    const Page = PAGES[activePage] ?? Calendar;

    return (
        <main className="main-view">
            <Page />
        </main>
    )
}