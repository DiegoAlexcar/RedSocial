import { useState, useEffect } from "react";
import CommentForm from "./commentform";
import ListComments from "./listcomments";

// ID único corregido (fix del error del video)
const generateId = () => Math.floor(Math.random() * 1_000_000) + Date.now();

// ─── Datos iniciales ──────────────────────────────────────────────────────────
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

// ─── CreatePost ───────────────────────────────────────────────────────────────
function CreatePost({ onPost }) {
  const [text, setText] = useState("");

  const handlePost = () => {
    if (!text.trim()) return;
    onPost(text.trim());
    setText("");
  };

  return (
    <div className="w3-card w3-white w3-round w3-margin-bottom">
      <div className="w3-container w3-padding">
        <div className="w3-row">
          <div className="w3-col" style={{width:"46px"}}>
            <img
              src="https://www.w3schools.com/w3images/avatar3.png"
              className="w3-circle"
              style={{width:"38px", height:"38px"}}
              alt="Tú"
            />
          </div>
          <div className="w3-rest">
            <input
              className="w3-input w3-border w3-round w3-light-grey"
              placeholder="¿Qué estás pensando, Tú?"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handlePost()}
            />
          </div>
        </div>
        <hr className="w3-border-top w3-margin-top w3-margin-bottom" />
        <div className="w3-row">
          <div className="w3-col s9">
            <button className="w3-button w3-small w3-round w3-hover-light-grey">📹 Video en vivo</button>
            <button className="w3-button w3-small w3-round w3-hover-light-grey">🖼️ Foto/Video</button>
            <button className="w3-button w3-small w3-round w3-hover-light-grey">😊 Sentimiento</button>
          </div>
          <div className="w3-col s3 w3-right-align">
            <button
              className={`w3-button w3-round w3-small ${text.trim() ? "w3-blue" : "w3-light-grey w3-text-grey"}`}
              onClick={handlePost}
              disabled={!text.trim()}
            >
              Publicar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PostCard ─────────────────────────────────────────────────────────────────
function PostCard({ post, onLike, onShare, onComment, onLikeComment, onReplyComment, onLikeReply }) {
  // manejo del boton comentario (igual que el profesor)
  let [btnComment, setBtnComment] = useState(false);
  let isShowComment = () => setBtnComment(!btnComment);

  // funcion para obtener comentarios del formulario (igual que el profesor)
  let [textComment, setTextComment] = useState("");
  let getCommentData = (comment) => {
    setTextComment(comment);
  };

  // useEffect: comprobar si hay un nuevo comentario (igual que el profesor)
  useEffect(() => {
    if (textComment) {
      onComment(textComment);
      setTextComment("");
    }
  }, [textComment]);

  // useEffect: log de likes
  useEffect(() => {
    console.log(`Post "${post.user}" ahora tiene ${post.likes} likes`);
  }, [post.likes]);

  return (
    <div className="w3-card w3-white w3-round w3-margin-bottom">

      {/* Header del post */}
      <div className="w3-container w3-padding">
        <div className="w3-row">
          <div className="w3-col" style={{width:"50px"}}>
            <img
              src={post.avatar}
              alt={post.user}
              className="w3-circle"
              style={{width:"40px", height:"40px"}}
            />
          </div>
          <div className="w3-rest">
            <strong>{post.user}</strong>
            <br />
            <span className="w3-small w3-text-grey">{post.time} · 🌐</span>
          </div>
          <div className="w3-col w3-right-align" style={{width:"40px"}}>
            <button className="w3-button w3-white w3-round w3-text-grey">···</button>
          </div>
        </div>
      </div>

      {/* Texto del post */}
      <div className="w3-container">
        <p>{post.text}</p>
      </div>

      {/* Imágenes */}
      {post.images && post.images.length > 0 && (
        <div className="w3-row">
          {post.images.map((img, i) => (
            <div key={i} className={post.images.length === 1 ? "w3-col s12" : "w3-col s6"}>
              <img
                src={img}
                alt=""
                className="w3-image"
                style={{width:"100%", height: post.images.length === 1 ? "320px" : "200px", objectFit:"cover"}}
              />
            </div>
          ))}
        </div>
      )}

      {/* Contadores */}
      <div className="w3-container w3-padding-small">
        <div className="w3-row w3-border-bottom w3-padding-small w3-small w3-text-grey">
          <div className="w3-col s6">
            {post.likes > 0 && <span>👍 <strong>{post.likes}</strong> Me gusta</span>}
          </div>
          <div className="w3-col s6 w3-right-align">
            {post.comments.length > 0 && <span>{post.comments.length} comentario(s)</span>}
            {post.shares > 0 && <span> · {post.shares} compartidos</span>}
          </div>
        </div>
      </div>

      {/* Botones de acción */}
      <div className="w3-row w3-border-bottom">
        <button
          className={`w3-col s4 w3-button w3-small ${post.likedByMe ? "w3-text-blue" : "w3-text-grey"}`}
          onClick={onLike}
        >
          👍 Me gusta
        </button>
        <button
          className={`w3-col s4 w3-button w3-small ${btnComment ? "w3-text-blue" : "w3-text-grey"}`}
          onClick={isShowComment}
        >
          💬 Comentar
        </button>
        <button
          className={`w3-col s4 w3-button w3-small ${post.sharedByMe ? "w3-text-blue" : "w3-text-grey"}`}
          onClick={onShare}
        >
          ↗️ Compartir
        </button>
      </div>

      {/* Comentarios existentes */}
      <div className="w3-container w3-padding-small">
        <ListComments
          listComData={post.comments}
          onLikeComment={onLikeComment}
          onReplyComment={onReplyComment}
          onLikeReply={onLikeReply}
        />

        {/* CommentForm: se muestra al presionar Comentar (igual que el profesor) */}
        {btnComment && <CommentForm getCommentData={getCommentData} />}
      </div>

    </div>
  );
}

// ─── Post: componente principal exportado (nombre del profesor) ───────────────
let Post = () => {
  let [posts, setPosts] = useState(INITIAL_POSTS);

  useEffect(() => {
    console.log(`Feed cargado con ${posts.length} publicaciones`);
  }, [posts.length]);

  const updatePost = (postId, updater) =>
    setPosts((prev) => prev.map((p) => (p.id === postId ? updater(p) : p)));

  const handleNewPost = (text) => {
    setPosts((prev) => [
      {
        id: generateId(), // ← ID único corregido
        user: "Tú",
        avatar: "https://www.w3schools.com/w3images/avatar3.png",
        time: "Ahora mismo",
        text,
        likes: 0, shares: 0,
        likedByMe: false, sharedByMe: false,
        comments: [], images: [],
      },
      ...prev,
    ]);
  };

  const handleLike = (postId) =>
    updatePost(postId, (p) => ({
      ...p,
      likedByMe: !p.likedByMe,
      likes: p.likedByMe ? p.likes - 1 : p.likes + 1,
    }));

  const handleShare = (postId) =>
    updatePost(postId, (p) => ({
      ...p,
      sharedByMe: !p.sharedByMe,
      shares: p.sharedByMe ? p.shares - 1 : p.shares + 1,
    }));

  const handleComment = (postId, text) =>
    updatePost(postId, (p) => ({
      ...p,
      comments: [
        ...p.comments,
        {
          id: generateId(),
          user: "Tú",
          avatar: "https://www.w3schools.com/w3images/avatar3.png",
          text,
          likes: 0, likedByMe: false, replies: [],
        },
      ],
    }));

  const handleLikeComment = (postId, ci) =>
    updatePost(postId, (p) => ({
      ...p,
      comments: p.comments.map((c, idx) =>
        idx === ci
          ? { ...c, likedByMe: !c.likedByMe, likes: c.likedByMe ? c.likes - 1 : c.likes + 1 }
          : c
      ),
    }));

  const handleReplyComment = (postId, ci, text) =>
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
                  likes: 0, likedByMe: false,
                },
              ],
            }
          : c
      ),
    }));

  const handleLikeReply = (postId, ci, ri) =>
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

  return (
    <div className="w3-col m7">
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
  );
};

export default Post;