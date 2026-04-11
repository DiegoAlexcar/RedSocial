import { useState } from "react";

let CommentForm = ({ getCommentData }) => {
  let [comment, setComment] = useState("");

  let getComment = (e) => {
    setComment(e.target.value);
  };

  return (
    <section className="comentarios w3-margin-top">
      <input
        className="w3-input w3-border w3-round"
        placeholder="Escribe un comentario..."
        value={comment}
        onChange={getComment}
        onKeyDown={(e) => {
          if (e.key === "Enter" && comment.trim()) {
            getCommentData(comment.trim());
            setComment("");
          }
        }}
      />
      <button
        className="w3-button w3-blue w3-round w3-small w3-margin-top"
        onClick={() => {
          if (!comment.trim()) return;
          getCommentData(comment.trim());
          setComment("");
        }}
      >
        ➤ Comentar
      </button>
    </section>
  );
};

export default CommentForm;