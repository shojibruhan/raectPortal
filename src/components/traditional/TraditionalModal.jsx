import React, { useState } from "react";
import Modal from "./Modal";

const TraditionalModal = () => {
  const [showModal, setShowModal] = useState(false);
  return (
    <div className="relative border border-black mt-10 text-center h-20 w-64 mb-5 p-2 overflow-hidden">
      <button
        onClick={() => setShowModal(true)}
        className="bg-black p-1 text-white rounded-md"
      >
        Show the Traditional Modal
      </button>
      {showModal && <Modal onClose={() => setShowModal(false)} />}
    </div>
  );
};

export default TraditionalModal;
