import React from "react";

const Modal = ({ onClose }) => {
  return (
    <div className="flex justify-evenly items-center border rounded-lg absolute top-20 bottom-20 left-12 z-10 bg-gray-950 p-2 text-white w-60 h-64 shadow-2xl opacity-90 font-semibold">
      <p className="mx-2">This is Modal</p>
      <button
        onClick={onClose}
        className="bg-white p-1 text-black border rounded-md font-light"
      >
        Close
      </button>
    </div>
  );
};

export default Modal;
