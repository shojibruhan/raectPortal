import React, { useState } from "react";
import Portal from "../../../Portal";
import Modal from "../Modal";

const PortalModal = () => {
  const [showModal, setShowModal] = useState(false);
  const handleClick = () => {
    console.log("Clicked");
  };

  return (
    <div
      className="relative border border-black mt-10 text-center h-20 w-64 mb-5 p-2 overflow-hidde "
      onClick={handleClick}
    >
      <button
        onClick={() => setShowModal(true)}
        className="bg-black p-1 text-white rounded-md"
      >
        Portal Modal
      </button>
      {showModal && (
        <Portal>
          <Modal onClose={() => setShowModal(false)} />
        </Portal>
      )}
    </div>
  );
};

export default PortalModal;
