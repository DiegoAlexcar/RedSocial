import { useState } from "react";

// ─── SingleReply ──────────────────────────────────────────────────────────────
function SingleReply({ reply, onLike }) {
  return (
    <div className="w3-row w3-margin-top" style={{paddingLeft: "40px"}}>
      <img
        src={reply.avatar}
        alt={reply.user}
        className="w3-circle w3-margin-right"
        style={{width: "28px", height: "28px"}}
      />
      <div className="w3-round w3-light-grey w3-padding-small w3-small" style={{display: "inline-block", maxWidth: "360px"}}>
        <strong>{reply.user}</strong><br />
        {reply.text}
      </div>
      <div style={{paddingLeft: "36px"}}>
        <button
          className={`w3-button w3-small w3-round ${reply.likedByMe ? "w3-blue" : "w3-white w3-border"}`}
          onClick={onLike}
        >
          👍 {reply.likes > 0 ? reply.likes : ""} Me gusta
        </button>
      </div>
    </div>
  );
}

// ─── CommentItem ──────────────────────────────────────────────────────────────
function CommentItem({ comment, onLike, onReply, onLikeReply }) {
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [showReplies, setShowReplies] = useState(true);
  const [replyText, setReplyText] = useState("");

  const handleReplySubmit = () => {
    if (!replyText.trim()) return;
    onReply(replyText.trim());
    setReplyText("");
    setShowReplyBox(false);
  };

  return (
    <div className="w3-margin-bottom">
      {/* Comentario principal */}
      <div className="w3-row">
        <img
          src={comment.avatar}
          alt={comment.user}
          className="w3-circle w3-margin-right"
          style={{width: "32px", height: "32px"}}
        />
        <div className="w3-round w3-light-grey w3-padding-small" style={{display: "inline-block", maxWidth: "440px"}}>
          <strong className="w3-small">{comment.user}</strong><br />
          <span className="w3-small">{comment.text}</span>
        </div>
      </div>

      {/* Acciones del comentario */}
      <div className="w3-row" style={{paddingLeft: "40px"}}>
        <button
          className={`w3-button w3-small w3-round ${comment.likedByMe ? "w3-blue" : "w3-white"}`}
          onClick={onLike}
        >
          👍 {comment.likes > 0 ? comment.likes : ""} Me gusta
        </button>
        <button
          className="w3-button w3-small w3-round w3-white"
          onClick={() => setShowReplyBox(!showReplyBox)}
        >
          💬 Responder
        </button>
        {comment.replies.length > 0 && (
          <button
            className="w3-button w3-small w3-round w3-white w3-text-blue"
            onClick={() => setShowReplies(!showReplies)}
          >
            {showReplies ? "▲ Ocultar" : `▼ ${comment.replies.length} respuesta(s)`}
          </button>
        )}
      </div>

      {/* Respuestas */}
      {showReplies &&
        comment.replies.map((reply, ri) => (
          <SingleReply
            key={reply.id}
            reply={reply}
            onLike={() => onLikeReply(ri)}
          />
        ))}

      {/* Caja nueva respuesta */}
      {showReplyBox && (
        <div className="w3-row w3-margin-top" style={{paddingLeft: "40px"}}>
          <input
            className="w3-input w3-border w3-round w3-small"
            placeholder="Escribe una respuesta..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleReplySubmit()}
          />
          <button
            className="w3-button w3-blue w3-round w3-small w3-margin-top"
            onClick={handleReplySubmit}
          >
            Responder
          </button>
        </div>
      )}
    </div>
  );
}

// ─── ListComments: firma original del profesor ────────────────────────────────
let ListComments = ({ listComData, onLikeComment, onReplyComment, onLikeReply }) => {
  return (
    <div className="w3-container">
      {listComData.map((comment, ci) => (
        <CommentItem
          key={comment.id}
          comment={{
            id: comment.id,
            user: comment.user || "Usuario",
            avatar: comment.avatar || "https://www.w3schools.com/w3images/avatar3.png",
            text: comment.text,
            likes: comment.likes || 0,
            likedByMe: comment.likedByMe || false,
            replies: comment.replies || [],
          }}
          onLike={() => onLikeComment && onLikeComment(ci)}
          onReply={(text) => onReplyComment && onReplyComment(ci, text)}
          onLikeReply={(ri) => onLikeReply && onLikeReply(ci, ri)}
        />
      ))}
    </div>
  );
};

export default ListComments;