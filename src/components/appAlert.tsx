import React, { ReactElement } from "react";
import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";

interface IProps {
  show: boolean;
  onClose: () => void;
  message: any;
  icon?: ReactElement;
}

const AppAlert = ({ show, onClose, message, icon }: IProps) => {
  const [isVisible, setIsVisible] = useState(show);

  useEffect(() => {
    setIsVisible(show);

    const timeout = setTimeout(() => {
      setIsVisible(false);
      onClose();
    }, 2000);

    return () => clearTimeout(timeout);
  }, [show, onClose]);

  return (
    <>
      {isVisible && (
        <div
          style={{
            animation: "fadeDown 0.5s ease-in-out forwards",
            position: "fixed",
            left: "35%",
            transform: "translate(-50%, -50%)",
          }}
          className="top-40 fixed left-1/2 w-3/12  rounded-xl shadow-xl bg-green-400 text-black p-4 transform -translate-x-1/2  transition-opacity duration-500 ease-in-out "
        >
          <div className="flex justify-between ">
            <p className="text-xl flex items-center">
              {icon}
              {message}
            </p>
            <span
              onClick={onClose}
              className="flex items-center cursor-pointer"
            >
              <FaTimes />
            </span>
          </div>
        </div>
      )}
    </>
  );
};

export default AppAlert;
