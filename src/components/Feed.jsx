import React, { useState, useEffect, useContext, createContext } from "react";

// ─── useContext: contexto global del usuario logueado ───────────────────────
const UserContext = createContext(null);

function useUser() {
  return useContext(UserContext);
}

// ─── Datos iniciales de posts ───────────────────────────────────────────────
const INITIAL_POSTS = [
  {
    id: 1,
    user: "John Doe",
    avatar: "https://www.w3schools.com/w3images/avatar2.png",
    time: "1 min ago",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. ¡Buen día a todos! 🌞",
    likes: 12,
    shares: 3,
    likedByMe: false,
    sharedByMe: false,
    comments: [
      {
        id: 101,
        user: "María López",
        avatar: "https://www.w3schools.com/w3images/avatar5.png",
        text: "¡Qué bonito día! 😊",
        likes: 2,
        likedByMe: false,
        replies: [
          {
            id: 1001,
            user: "John Doe",
            avatar: "https://www.w3schools.com/w3images/avatar2.png",
            text: "¡Gracias María! 🙌",
            likes: 1,
            likedByMe: false,
          },
        ],
      },
    ],
    images: [
      "https://www.w3schools.com/w3images/lights.jpg",
      "https://www.w3schools.com/w3images/nature.jpg",
    ],
  },
  {
    id: 2,
    user: "Jane Doe",
    avatar: "https://www.w3schools.com/w3images/avatar5.png",
    time: "16 min ago",
    text: "Explorando React Hooks hoy. ¡useState, useEffect y useContext son increíbles! 🚀",
    likes: 8,
    shares: 1,
    likedByMe: false,
    sharedByMe: false,
    comments: [],
    images: [],
  },
  {
    id: 3,
    user: "Angie Jane",
    avatar: "https://www.w3schools.com/w3images/avatar6.png",
    time: "32 min ago",
    text: "¿Han visto este atardecer? ¡Simplemente hermoso! 🌅",
    likes: 25,
    shares: 7,
    likedByMe: false,
    sharedByMe: false,
    comments: [],
    images: ["https://www.w3schools.com/w3images/forest.jpg"],
  },
];

// ─── Componente: Avatar ──────────────────────────────────────────────────────
function Avatar({ src, size = 40, name }) {
  return (
    <img
      src={src}
      alt={name}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        objectFit: "cover",
        flexShrink: 0,
        border: "2px solid #e4e6eb",
      }}
    />
  );
}

// ─── Componente: ReplyBox ────────────────────────────────────────────────────
function ReplyBox({ onSubmit }) {
  const currentUser = useUser();
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (!text.trim()) return;
    onSubmit(text.trim());
    setText("");
  };

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8, paddingLeft: 48 }}>
      <Avatar src={currentUser.avatar} size={28} name={currentUser.name} />
      <div style={{ flex: 1, display: "flex", background: "#f0f2f5", borderRadius: 20, overflow: "hidden" }}>
        <input
          style={{
            flex: 1,
            border: "none",
            background: "transparent",
            padding: "6px 14px",
            fontSize: 13,
            outline: "none",
          }}
          placeholder="Escribe una respuesta..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
        <button
          onClick={handleSubmit}
          style={{
            border: "none",
            background: "transparent",
            padding: "0 12px",
            cursor: "pointer",
            color: "#1877f2",
            fontWeight: 600,
            fontSize: 13,
          }}
        >
          Responder
        </button>
      </div>
    </div>
  );
}

// ─── Componente: SingleReply ─────────────────────────────────────────────────
function SingleReply({ reply, onLike }) {
  return (
    <div style={{ display: "flex", gap: 8, marginTop: 6, paddingLeft: 48 }}>
      <Avatar src={reply.avatar} size={28} name={reply.user} />
      <div>
        <div
          style={{
            background: "#f0f2f5",
            borderRadius: 18,
            padding: "6px 12px",
            maxWidth: 360,
          }}
        >
          <strong style={{ fontSize: 13, display: "block" }}>{reply.user}</strong>
          <span style={{ fontSize: 13 }}>{reply.text}</span>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 4, paddingLeft: 8 }}>
          <button
            onClick={onLike}
            style={{
              border: "none",
              background: "none",
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 600,
              color: reply.likedByMe ? "#1877f2" : "#65676b",
            }}
          >
            👍 {reply.likes > 0 ? reply.likes : ""} Me gusta
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Componente: CommentItem ─────────────────────────────────────────────────
function CommentItem({ comment, onLike, onReply, onLikeReply }) {
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [showReplies, setShowReplies] = useState(true);

  return (
    <div style={{ marginBottom: 10 }}>
      {/* Comentario principal */}
      <div style={{ display: "flex", gap: 8 }}>
        <Avatar src={comment.avatar} size={32} name={comment.user} />
        <div>
          <div
            style={{
              background: "#f0f2f5",
              borderRadius: 18,
              padding: "8px 14px",
              maxWidth: 440,
            }}
          >
            <strong style={{ fontSize: 13, display: "block" }}>{comment.user}</strong>
            <span style={{ fontSize: 14 }}>{comment.text}</span>
          </div>
          <div style={{ display: "flex", gap: 14, marginTop: 4, paddingLeft: 8 }}>
            <button
              onClick={onLike}
              style={{
                border: "none",
                background: "none",
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 600,
                color: comment.likedByMe ? "#1877f2" : "#65676b",
              }}
            >
              👍 {comment.likes > 0 ? comment.likes : ""} Me gusta
            </button>
            <button
              onClick={() => setShowReplyBox(!showReplyBox)}
              style={{
                border: "none",
                background: "none",
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 600,
                color: "#65676b",
              }}
            >
              💬 Responder
            </button>
            {comment.replies.length > 0 && (
              <button
                onClick={() => setShowReplies(!showReplies)}
                style={{
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                  fontSize: 12,
                  color: "#1877f2",
                }}
              >
                {showReplies ? "▲ Ocultar" : `▼ ${comment.replies.length} respuesta(s)`}
              </button>
            )}
          </div>
        </div>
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

      {/* Caja de nueva respuesta */}
      {showReplyBox && (
        <ReplyBox
          onSubmit={(text) => {
            onReply(text);
            setShowReplyBox(false);
          }}
        />
      )}
    </div>
  );
}

// ─── Componente: PostCard ────────────────────────────────────────────────────
function PostCard({ post, onLike, onShare, onComment, onLikeComment, onReplyComment, onLikeReply }) {
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [commentText, setCommentText] = useState("");
  const currentUser = useUser();

  // useEffect: log cada vez que cambian los likes (demostración de useEffect)
  useEffect(() => {
    console.log(`Post ID ${post.id} ("${post.user}") ahora tiene ${post.likes} likes`);
  }, [post.likes]);

  const handleComment = () => {
    if (!commentText.trim()) return;
    onComment(commentText.trim());
    setCommentText("");
  };

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 8,
        boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
        marginBottom: 16,
        overflow: "hidden",
      }}
    >
      {/* Header del post */}
      <div style={{ padding: "12px 16px", display: "flex", alignItems: "center", gap: 10 }}>
        <Avatar src={post.avatar} size={40} name={post.user} />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 15, color: "#050505" }}>{post.user}</div>
          <div style={{ fontSize: 12, color: "#65676b", display: "flex", alignItems: "center", gap: 4 }}>
            {post.time} · 🌐
          </div>
        </div>
        <button
          style={{
            border: "none",
            background: "none",
            cursor: "pointer",
            fontSize: 20,
            color: "#65676b",
            padding: "4px 8px",
            borderRadius: 4,
          }}
          title="Opciones"
        >
          ···
        </button>
      </div>

      {/* Texto del post */}
      <div style={{ padding: "0 16px 12px", fontSize: 15, color: "#050505", lineHeight: 1.4 }}>
        {post.text}
      </div>

      {/* Imágenes */}
      {post.images.length > 0 && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: post.images.length === 1 ? "1fr" : "1fr 1fr",
            gap: 2,
          }}
        >
          {post.images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt=""
              style={{ width: "100%", height: post.images.length === 1 ? 320 : 200, objectFit: "cover" }}
            />
          ))}
        </div>
      )}

      {/* Contadores */}
      <div
        style={{
          padding: "8px 16px",
          display: "flex",
          justifyContent: "space-between",
          color: "#65676b",
          fontSize: 14,
          borderBottom: "1px solid #e4e6eb",
        }}
      >
        <span>
          {post.likes > 0 && (
            <>👍 <strong>{post.likes}</strong> {post.likes === 1 ? "Me gusta" : "Me gusta"}</>
          )}
        </span>
        <span>
          {post.comments.length > 0 && `${post.comments.length} comentario(s)`}
          {post.shares > 0 && `  ·  ${post.shares} compartidos`}
        </span>
      </div>

      {/* Botones de acción */}
      <div
        style={{
          display: "flex",
          borderBottom: "1px solid #e4e6eb",
        }}
      >
        {[
          {
            icon: "👍",
            label: post.likedByMe ? "Te gusta" : "Me gusta",
            active: post.likedByMe,
            action: onLike,
          },
          {
            icon: "💬",
            label: "Comentar",
            active: showCommentBox,
            action: () => setShowCommentBox(!showCommentBox),
          },
          {
            icon: "↗️",
            label: post.sharedByMe ? "Compartido" : "Compartir",
            active: post.sharedByMe,
            action: onShare,
          },
        ].map((btn) => (
          <button
            key={btn.label}
            onClick={btn.action}
            style={{
              flex: 1,
              border: "none",
              background: "none",
              padding: "8px 4px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              fontSize: 14,
              fontWeight: 600,
              color: btn.active ? "#1877f2" : "#65676b",
              borderRadius: 4,
              transition: "background 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f2f5")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
          >
            {btn.icon} {btn.label}
          </button>
        ))}
      </div>

      {/* Sección de comentarios */}
      <div style={{ padding: "8px 16px" }}>
        {post.comments.map((comment, ci) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            onLike={() => onLikeComment(ci)}
            onReply={(text) => onReplyComment(ci, text)}
            onLikeReply={(ri) => onLikeReply(ci, ri)}
          />
        ))}

        {/* Input nuevo comentario */}
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 4 }}>
          <Avatar src={currentUser.avatar} size={32} name={currentUser.name} />
          <div
            style={{
              flex: 1,
              display: "flex",
              background: "#f0f2f5",
              borderRadius: 20,
              overflow: "hidden",
            }}
          >
            <input
              style={{
                flex: 1,
                border: "none",
                background: "transparent",
                padding: "8px 14px",
                fontSize: 14,
                outline: "none",
              }}
              placeholder="Escribe un comentario..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleComment()}
            />
            <button
              onClick={handleComment}
              style={{
                border: "none",
                background: "transparent",
                padding: "0 12px",
                cursor: "pointer",
                color: "#1877f2",
                fontSize: 16,
              }}
              title="Enviar"
            >
              ➤
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Componente: CreatePost ──────────────────────────────────────────────────
function CreatePost({ onPost }) {
  const currentUser = useUser();
  const [text, setText] = useState("");

  const handlePost = () => {
    if (!text.trim()) return;
    onPost(text.trim());
    setText("");
  };

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 8,
        boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
        marginBottom: 16,
        padding: 12,
      }}
    >
      <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
        <Avatar src={currentUser.avatar} size={40} name={currentUser.name} />
        <div
          style={{
            flex: 1,
            background: "#f0f2f5",
            borderRadius: 20,
            padding: "8px 16px",
            cursor: "text",
            color: "#65676b",
            fontSize: 15,
          }}
        >
          <input
            style={{
              width: "100%",
              border: "none",
              background: "transparent",
              outline: "none",
              fontSize: 15,
              color: "#050505",
            }}
            placeholder={`¿Qué estás pensando, ${currentUser.name}?`}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handlePost()}
          />
        </div>
      </div>
      <hr style={{ border: "none", borderTop: "1px solid #e4e6eb", margin: "8px 0" }} />
      <div style={{ display: "flex", justifyContent: "space-around" }}>
        {["📹 Video en vivo", "🖼️ Foto/Video", "😊 Sentimiento"].map((opt) => (
          <button
            key={opt}
            style={{
              border: "none",
              background: "none",
              cursor: "pointer",
              padding: "6px 12px",
              borderRadius: 6,
              fontWeight: 600,
              fontSize: 13,
              color: "#65676b",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f2f5")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
          >
            {opt}
          </button>
        ))}
        <button
          onClick={handlePost}
          style={{
            border: "none",
            background: text.trim() ? "#1877f2" : "#e4e6eb",
            color: text.trim() ? "#fff" : "#bcc0c4",
            cursor: text.trim() ? "pointer" : "default",
            padding: "6px 20px",
            borderRadius: 6,
            fontWeight: 700,
            fontSize: 14,
            transition: "background 0.2s",
          }}
        >
          Publicar
        </button>
      </div>
    </div>
  );
}

// ─── Componente principal: Feed ──────────────────────────────────────────────
export default function Feed() {
  const [posts, setPosts] = useState(INITIAL_POSTS);

  // useEffect: muestra en consola cuántos posts hay al cargar y cuando cambia
  useEffect(() => {
    console.log(`Feed cargado con ${posts.length} publicaciones`);
  }, [posts.length]);

  // Corrección del error de ID: usar crypto.randomUUID() o Date.now() + Math.random()
  const generateId = () => Math.floor(Math.random() * 1_000_000) + Date.now();

  const handleNewPost = (text) => {
    const newPost = {
      id: generateId(), // ← ID único corregido (no repite IDs existentes)
      user: "Tú",
      avatar: "https://www.w3schools.com/w3images/avatar3.png",
      time: "Ahora mismo",
      text,
      likes: 0,
      shares: 0,
      likedByMe: false,
      sharedByMe: false,
      comments: [],
      images: [],
    };
    setPosts((prev) => [newPost, ...prev]);
  };

  const updatePost = (postId, updater) => {
    setPosts((prev) => prev.map((p) => (p.id === postId ? updater(p) : p)));
  };

  const handleLike = (postId) => {
    updatePost(postId, (p) => ({
      ...p,
      likedByMe: !p.likedByMe,
      likes: p.likedByMe ? p.likes - 1 : p.likes + 1,
    }));
  };

  const handleShare = (postId) => {
    updatePost(postId, (p) => ({
      ...p,
      sharedByMe: !p.sharedByMe,
      shares: p.sharedByMe ? p.shares - 1 : p.shares + 1,
    }));
  };

  const handleComment = (postId, text) => {
    updatePost(postId, (p) => ({
      ...p,
      comments: [
        ...p.comments,
        {
          id: generateId(),
          user: "Tú",
          avatar: "https://www.w3schools.com/w3images/avatar3.png",
          text,
          likes: 0,
          likedByMe: false,
          replies: [],
        },
      ],
    }));
  };

  const handleLikeComment = (postId, ci) => {
    updatePost(postId, (p) => ({
      ...p,
      comments: p.comments.map((c, idx) =>
        idx === ci
          ? { ...c, likedByMe: !c.likedByMe, likes: c.likedByMe ? c.likes - 1 : c.likes + 1 }
          : c
      ),
    }));
  };

  const handleReplyComment = (postId, ci, text) => {
    updatePost(postId, (p) => ({
      ...p,
      comments: p.comments.map((c, idx) =>
        idx === ci
          ? {
              ...c,
              replies: [
                ...c.replies,
                {
                  id: generateId(),
                  user: "Tú",
                  avatar: "https://www.w3schools.com/w3images/avatar3.png",
                  text,
                  likes: 0,
                  likedByMe: false,
                },
              ],
            }
          : c
      ),
    }));
  };

  const handleLikeReply = (postId, ci, ri) => {
    updatePost(postId, (p) => ({
      ...p,
      comments: p.comments.map((c, idx) =>
        idx === ci
          ? {
              ...c,
              replies: c.replies.map((r, ridx) =>
                ridx === ri
                  ? { ...r, likedByMe: !r.likedByMe, likes: r.likedByMe ? r.likes - 1 : r.likes + 1 }
                  : r
              ),
            }
          : c
      ),
    }));
  };

  // useContext: proveemos el usuario actual a todos los componentes hijos
  const currentUser = {
    name: "Tú",
    avatar: "https://www.w3schools.com/w3images/avatar3.png",
  };

  return (
    <UserContext.Provider value={currentUser}>
      <div style={{ maxWidth: 598, margin: "0 auto", padding: "0 8px" }}>
        <CreatePost onPost={handleNewPost} />

        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onLike={() => handleLike(post.id)}
            onShare={() => handleShare(post.id)}
            onComment={(text) => handleComment(post.id, text)}
            onLikeComment={(ci) => handleLikeComment(post.id, ci)}
            onReplyComment={(ci, text) => handleReplyComment(post.id, ci, text)}
            onLikeReply={(ci, ri) => handleLikeReply(post.id, ci, ri)}
          />
        ))}
      </div>
    </UserContext.Provider>
  );
}
