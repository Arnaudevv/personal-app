// Styles aplyed on "styles/app.css"
import { Calendar } from '../features/calendar/calendar'
import { Home } from '../features/home/home'

const PAGES = {
    calendar: Calendar,
    home: Home,
};

export function MainView( { activePage }) {
    const Page = PAGES[activePage] ?? Home;

    return (
        <main className="main-view">
            <div className='main-page-header'></div>
            <Page />
        </main>
    )
}