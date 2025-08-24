import React from "react";

const Child = () => {
  return (
    <div className="border border-red-500 p-1 m-1">
      <h1>I am Child</h1>
      <button>Click</button>
    </div>
  );
};

const Modal = ({ onClose }) => {
  return (
    <div
      className="flex flex-col items-center border rounded-lg absolute top-20 bottom-20 left-12 z-10 bg-gray-950 p-2 text-white w-60 h-64 shadow-2xl opacity-90 font-semibold"
      role="dialog"
      aria-modal="true"
    >
      <p className="mx-2">This is Modal</p>
      <Child />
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
