import '../styles/sidebar.css'
import { LayoutDashboard, Server, FileText, Calendar, StickyNote, Timer } from "lucide-react";
import { getCurrentWindow } from "@tauri-apps/api/window";

const appWindow = getCurrentWindow();

const GROUPS = [
    {
        title: "GENERAL",
        features: [
            { id: "home", label: "Home", Icon: LayoutDashboard },
            { id: "projects", label: "Projects", Icon: Server },
            { id: "documents", label: "Documents", Icon: FileText },
            { id: "calendar", label: "Calendar", Icon: Calendar },
        ],
    },
    {
        title: "UTILITIES",
        features: [
            { id: "notes", label: "Notes", Icon: StickyNote },
            { id: "timer", label: "Timer", Icon: Timer },
        ],
    },
];

function FeatureGroup({ title, features, activePage, setActivePage }) {
    const index = features.findIndex((feature) => feature.id === activePage);

    return (
        <div className="general-features-nav">
            <h2 className="features-switchbartype-tittle">{title}</h2>

            <div className="feature-list">
                {index >= 0 && (
                    <span
                        className="feature-indicator"
                        style={{ transform: `translateY(calc(${index} * (var(--btn-size) + 2px)))` }}
                    />
                )}

                {features.map(({ id, label, Icon }) => (
                    <button
                        key={id}
                        className={`general-feature-btn ${activePage === id ? "selected" : ""}`}
                        onClick={() => setActivePage(id)}
                    >
                        <Icon size={16} strokeWidth={1.75} />
                        <span>{label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}

export function Sidebar({ isAsideOpen, activePage, setActivePage }) {
    return (
        <aside className={isAsideOpen ? "sidebar opened" : "sidebar"}>
            <div className='sidebar-header'>
                <div className="window-controls" data-tauri-drag-region>
                    <button onClick={() => appWindow.toggleMaximize()} aria-label="Maximizar" />
                    <button onClick={() => appWindow.minimize()} aria-label="Minimizar" />
                    <button onClick={() => appWindow.close()} aria-label="Cerrar" />
                </div>

                <h1 className='app-tittle'>{isAsideOpen ? "Untitled UI" : "UI"}</h1>
            </div>

            <div className="features-nav">
                {GROUPS.map((group) => (
                    <FeatureGroup
                        key={group.title}
                        {...group}
                        activePage={activePage}
                        setActivePage={setActivePage}
                    />
                ))}
            </div>

            <footer className='sidebar-footer'></footer>

        </aside>
    )
}


export function SidebarToggle({ isOpen, onClick }) {
    return (
        <button 
            type="button"
            className={isOpen ? "sidebar-toggle opened" : "sidebar-toggle"}
            onClick={onClick}
            aria-controls="app-sidebar"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Ocultar barra lateral" : "Mostrar barra lateral"}
        >
        {isOpen ? "‹" : "›"}
        </button>
    );
}