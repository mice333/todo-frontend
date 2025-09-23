import { useState } from "react";
import Modal from "./Modal";

export default function Button({ children }) {
  const [modal, setModal] = useState(false);
  return (
    <div>
      <button onClick={() => setModal(true)}>{children}</button>
      {modal && (
        <Modal open={setModal} title={"modal"}>
          {"Окей летс гоу"}
        </Modal>
      )}
    </div>
  );
}
