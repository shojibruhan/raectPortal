import React from "react";

const Modal = ({ onClose }) => {
  return (
    <div className="flex justify-evenly items-center border rounded-lg absolute top-20 bottom-20 left-20 z-20">
      <p className="text-cyan-600">This is Modal</p>
      <button
        onClick={onClose}
        className="bg-black p-1 text-white border rounded-md"
      >
        Close
      </button>
    </div>
  );
};

export default Modal;
