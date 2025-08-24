import React, { useState } from "react";
import { createPortal } from "react-dom";
import Modal from "../Modal";

const PortalModal = () => {
  const [showModal, setShowModal] = useState(false);
  return (
    <div className="relative border border-black mt-10 text-center h-20 w-64 mb-5 p-2 overflow-hidden">
      <button
        onClick={() => setShowModal(true)}
        className="bg-black p-1 text-white rounded-md"
      >
        Portal Modal
      </button>
      {showModal &&
        createPortal(
          <Modal onClose={() => setShowModal(false)} />,
          document.getElementById("portal-root")
        )}
    </div>
  );
};

export default PortalModal;
