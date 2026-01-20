import React, { useContext, useEffect, useState } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import { FiShoppingCart } from "react-icons/fi";
import { BsChatLeft } from "react-icons/bs";
import { RiNotification3Line } from "react-icons/ri";
import { MdKeyboardArrowDown } from "react-icons/md";
import { TooltipComponent } from "@syncfusion/ej2-react-popups";

import avatar from "../data/avatar.jpg";
import { Cart, Chat, Notification, UserProfile } from "./";
import StateContext from "../context/ContextProvider";

const NavButton = ({ title, customFunc, icon, color, dotColor}) => (
  <TooltipComponent content={title} position="bottomCenter">
    <button
      type="button"
      onClick={customFunc}
      style={{ color }}
      className="relative text-xl rounded-full p-3 hover:bg-light-gray"
    >
      <span
        style={{ background: dotColor }}
        className="absolute inline-flex rounded-full h-2 w-2 right-2 top-2"
      />
      {icon}
    </button>
  </TooltipComponent>
);
const Navbar = () => {
  const {
    setActiveMenu,
    setNotification,
    chat,
    setchat,
    notification,
    cart,
    setCart,
    setScreenSize,
    screenSize,
    currentColor,
    user,
    setUser
  } = useContext(StateContext);

  useEffect(() => {
    const handleReSize = () => setScreenSize(window.innerWidth);
    window.addEventListener("resize", handleReSize);
    handleReSize();

    return () => window.removeEventListener("resize", handleReSize);
  }, []);

  useEffect(() => {
    screenSize <= 900 ? setActiveMenu(false) : setActiveMenu(true);
  }, [screenSize]);
  return (
    <div className="flex justify-between p-2 md:mx-6 relative">
      <NavButton
        title="Menu"
        customFunc={() => setActiveMenu((prev) => !prev)}
        color={currentColor}
        icon={<AiOutlineMenu size={30}/>}
      />
      <div className="flex">
        <button
          type="button"
          onClick={() => setCart((prev) => !prev)}
          style={{ color: currentColor }}
          className="relative text-xl rounded-full p-3 hover:bg-light-gray"
        >
          <span
            className="absolute inline-flex rounded-full h-2 w-2 right-2 top-2"
          />
          <FiShoppingCart size={26}/>
        </button>

        <button
          type="button"
          onClick={() => setchat((prev) => !prev)}
          style={{ color: currentColor }}
          className="relative text-xl rounded-full p-3 hover:bg-light-gray"
        >
          <span
            className="absolute inline-flex rounded-full h-2 w-2 right-2 top-2"
          />
          <BsChatLeft size={26}/>
        </button>

        <button
          type="button"
          onClick={() => setNotification((prev) => !prev)}
          style={{ color: currentColor }}
          className="relative text-xl rounded-full p-3 hover:bg-light-gray"
        >
          <span
            className="absolute inline-flex rounded-full h-2 w-2 right-2 top-2"
          />
          <RiNotification3Line size={26}/>
        </button>

        <TooltipComponent content="User Profile" position="bottomCenter">
          <div className="flex item-center gap-2 cursor-pointer p-1 hover:bg-light-gray rounded-lg" onClick={() => setUser((prev) => !prev)}>
            <img src={avatar} alt="" className="rounded-full w-8 h-8" />
            <p>
              <span className="text-gray-400 text-14">Hi,</span>{" "}
              <span className="text-gray-400 font-bold ml-1 text-14">
                Micheal
              </span>
            </p>
            <MdKeyboardArrowDown className="text-gray-400 text-14" />
          </div>
        </TooltipComponent>
      </div>
      {cart ? <Cart /> : ""}
      {chat ? <Chat /> : ""}
      {notification ? <Notification /> : ""}
      {user ? <UserProfile/>  : ''}
    </div>
  );
};

export default Navbar;
