import React from "react";
import "./Modal.css";

const Modal = ({ handleClose, show, children }) => {
  const showModal = show ? "modal display-block" : "modal display-none";

  return (
    <>
      <div className={showModal}>
        <section className="modal-main">
          <span className="closeButton" onClick={() => handleClose(false)}>
            X
          </span>
          {children}
        </section>
      </div>
    </>
  );
};

export default Modal;
