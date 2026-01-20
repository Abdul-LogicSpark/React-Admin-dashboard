import React from "react";
import "./App.css";
import { Routes, Route} from 'react-router-dom'
import { FiSettings } from "react-icons/fi";
import { TooltipComponent } from "@syncfusion/ej2-react-popups";
import "@syncfusion/ej2-react-popups/styles/material.css";
import { Navbar, Footer, Sidebar, ThemeSettings } from './components';
import { Ecommerce, Orders, Calendar, Employees, Stacked, Pyramid, Customers, Kanban, Line, Area, Bar, Pie, Financial ,ColorPicker, ColorMapping, Editor } from './pages';

import StateContext from "./context/ContextProvider";
import { useContext } from "react";
const App = () => {
  const {activeMenu, setThemeSettings, currentColor, currentMode} = useContext(StateContext)
  return (
    <div className={currentMode === 'dark' ? 'dark' : ''}>
    <div className="flex relative dark:bg-main-dark-bg">
      <div className="fixed right-4 bottom-4" style={{ zIndex: "1000" }}>
        <TooltipComponent content="Settings" position="Top">
          <button style={{backgroundColor : currentColor}} className="bg-white rounded-full p-3" onClick={() => setThemeSettings(true)}>
            <FiSettings size={36} />
          </button>
        </TooltipComponent>
      </div>

      {/* SIDEBAR  */}
      {activeMenu ? (
        <div className="sidebar fixed w-72 dark:bg-main-dark-bg bg-white">
          <Sidebar/>
        </div>
      ) : (
        <div className="w-0 dark:bg-secondary-dark-bg"> Sidebar w-0 </div>
      )}

      {/* NAVBAR */}
      <div className={`dark:bg-main-dark-bg bg-main-bg min-h-screen w-full ${
          activeMenu ? "md:ml-72" : "flex-2"
        } `}>
          <div className="fixed md:static bg-main-bg dark:bg-main-dark-bg navbar w-full">
            <Navbar/>
          </div>
        
        <div>
          <ThemeSettings/>

        <Routes>
                {/* dashboard  */}
                <Route path="/" element={(<Ecommerce />)} />
                <Route path="/ecommerce" element={(<Ecommerce />)} />

                {/* pages  */}
                <Route path="/orders" element={<Orders />} />
                <Route path="/employees" element={<Employees />} />
                <Route path="/customers" element={<Customers />} />

                {/* apps  */}
                <Route path="/kanban" element={<Kanban />} />
                <Route path="/editor" element={<Editor />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/color-picker" element={<ColorPicker />} />

                {/* charts  */}
                <Route path="/line" element={<Line />} />
                <Route path="/area" element={<Area />} />
                <Route path="/bar" element={<Bar />} />
                <Route path="/pie" element={<Pie />} />
                <Route path="/financial" element={<Financial />} />
                <Route path="/color-mapping" element={<ColorMapping />} />
                <Route path="/pyramid" element={<Pyramid />} />
                <Route path="/stacked" element={<Stacked />} />
              </Routes>
            </div>
            <Footer/>
        </div> 
     </div>
     </div>
  );
};

export default App;
