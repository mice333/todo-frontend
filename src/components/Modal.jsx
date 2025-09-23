import "./Modal.css";

export default function Modal({ title, children, open }) {
  return (
    <div className="modal-background">
      <div className="modal">
        <div className="modal-header">
          <h2>Title</h2>
          <div style={{ cursor: "pointer" }} onClick={() => open(false)}>
            &#10006;
          </div>
        </div>
        <div className="modal-description">{children}</div>
      </div>
    </div>
  );
}
