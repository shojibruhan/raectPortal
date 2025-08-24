import React from "react";
import PortalModal from "./components/modal/portal_modal/PortalModal";
import TraditionalModal from "./components/traditional/TraditionalModal";

const App = () => {
  return (
    <div>
      <TraditionalModal />
      <PortalModal />
    </div>
  );
};

export default App;
