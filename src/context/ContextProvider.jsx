import { createContext, useState } from "react";

const StateContext = createContext();

export const ContextProvider = (props) => {
 

  const [activeMenu, setActiveMenu] = useState(true);
  const [screenSize, setScreenSize] = useState("");
  const [currentColor, setCurrentColor] = useState("#03c9d7");
  const [currentMode, setCurrentMode] = useState("light");
  const [themeSettings, setThemeSettings] = useState(false);

  const [cart, setCart] = useState(false);
  const [chat, setchat] = useState(false);
  const [notification, setNotification] = useState(false);
  const [user, setUser] = useState(false);

  const setMode = (e) => {
    setCurrentMode(e.target.value);

    localStorage.setItem("themeMode", e.target.value);
    setThemeSettings(false);
  };
  const setColor = (color) => {
    setCurrentColor(color);

    localStorage.setItem("colorMode", color);
    setThemeSettings(false);
  };

  return (
    <StateContext.Provider
      value={{
        activeMenu,
        currentColor,
        setCurrentColor,
        setMode,
        setColor,
        currentMode,
        setCurrentMode,
        setActiveMenu,
        cart,
        setCart,
        chat,
        setchat,
        notification,
        setNotification,
        screenSize,
        setScreenSize,
        themeSettings,
        setThemeSettings,
        user,
        setUser
      }}
    >
      {props.children}
    </StateContext.Provider>
  );
};

export default StateContext;
