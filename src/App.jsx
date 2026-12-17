import "./styles/app.css";
import { useState } from "react";
import { MainView } from "./layout/mainView.jsx";
import { Sidebar, SidebarToggle } from "./layout/sidebar.jsx";

function App() {
  const [activePage, setActivePage] = useState("")
  const [isAsideOpen, setIsAsideOpen] = useState(true);

  
  return (
    <main className="main-layout">
      <div className="draggable-area" data-tauri-drag-region></div>
      <Sidebar isAsideOpen={isAsideOpen} activePage={activePage} setActivePage={setActivePage}/>
      <SidebarToggle isOpen={isAsideOpen} onClick={() => setIsAsideOpen(open => !open)} />
      <MainView activePage={activePage}/>
    </main>
  )
}

export default App;
