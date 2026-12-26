import { Heart, LogOut, MessageCircle, Pencil, Search, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useDispatch, useSelector } from "react-redux";
import logo from "./img/logo.webp";
import { actions, type Post, type State } from "./store";
import * as S from "./style";

const TITLE_MAX = 80;
const CONTENT_MAX = 500;

function timeAgo(iso: string) {
  const minutes = Math.floor((Date.now() - new Date(iso).getTime()) / 60_000);
  const format = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  if (minutes < 1) return "just now";
  if (minutes < 60) return format.format(-minutes, "minute");
  if (minutes < 1440) return format.format(-Math.floor(minutes / 60), "hour");
  return format.format(-Math.floor(minutes / 1440), "day");
}

const hue = (name: string) => [...name].reduce((sum, c) => sum * 31 + c.charCodeAt(0), 7) % 360;

const Avatar = ({ name, size = 44 }: { name: string; size?: number }) => (
  <S.Avatar aria-hidden="true" style={{ width: size, height: size, fontSize: size * 0.45, background: `hsl(${hue(name)} 62% 74%)` }}>
    {name.slice(0, 1).toUpperCase()}
  </S.Avatar>
);

const Time = ({ iso }: { iso: string }) => <time dateTime={iso} title={new Date(iso).toLocaleString("en")}>{timeAgo(iso)}</time>;

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (ref.current && !ref.current.open) ref.current.showModal();
  }, []);
  return (
    <S.Dialog ref={ref} onClose={onClose} aria-label={title}>
      <h2>{title}</h2>
      {children}
    </S.Dialog>
  );
}

/** Same fields to write a new post and to edit one. */
function PostForm({ post, onDone }: { post?: Post; onDone?: () => void }) {
  const dispatch = useDispatch();
  const [title, setTitle] = useState(post?.title ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const left = CONTENT_MAX - content.length;
  const save = (e: FormEvent) => {
    e.preventDefault();
    const data = { title: title.trim(), content: content.trim() };
    dispatch(post ? actions.updatePost({ id: post.id, ...data }) : actions.createPost(data));
    setTitle("");
    setContent("");
    onDone?.();
  };
  return (
    <S.Form onSubmit={save}>
      <label>Title <input value={title} maxLength={TITLE_MAX} onChange={(e) => setTitle(e.target.value)} placeholder="Sum it up in one line" /></label>
      <label>Content <textarea value={content} maxLength={CONTENT_MAX} onChange={(e) => setContent(e.target.value)} placeholder="What happened, and what did you learn?" /></label>
      <div>
        {content && <small>{left} characters left</small>}
        {post && <S.Button type="button" $quiet onClick={onDone}>Cancel</S.Button>}
        <S.Button disabled={!title.trim() || !content.trim()}>{post ? "Save" : "Post"}</S.Button>
      </div>
    </S.Form>
  );
}

function Login() {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  return (
    <S.LoginPage>
      <section>
        <img src={logo} alt="CodeLeap" width="1212" height="331" />
        <h1>Short posts about building software</h1>
      </section>
      <S.Form onSubmit={(e) => { e.preventDefault(); dispatch(actions.login(name.trim())); }}>
        <h2>Pick a username to join</h2>
        <label>Username <input value={name} maxLength={24} onChange={(e) => setName(e.target.value)} autoComplete="username" /></label>
        <S.Button disabled={!name.trim()}>Enter</S.Button>
        <small>This is a demo: any name works, and your posts stay in this browser.</small>
      </S.Form>
    </S.LoginPage>
  );
}

function Comments({ post, username }: { post: Post; username: string }) {
  const dispatch = useDispatch();
  const [text, setText] = useState("");
  const send = (e: FormEvent) => {
    e.preventDefault();
    dispatch(actions.addComment({ postId: post.id, content: text.trim() }));
    setText("");
  };
  return (
    <S.Comments>
      <ul>
        {post.comments.map((c) => (
          <li key={c.id}>
            <Avatar name={c.username} size={32} />
            <div>
              <p className="meta"><b>@{c.username}</b> <Time iso={c.createdAt} /></p>
              <p>{c.content}</p>
            </div>
            {c.username === username && (
              <S.Icon onClick={() => dispatch(actions.deleteComment({ postId: post.id, id: c.id }))} aria-label="Delete comment"><X /></S.Icon>
            )}
          </li>
        ))}
      </ul>
      <form onSubmit={send}>
        <input value={text} maxLength={280} onChange={(e) => setText(e.target.value)} aria-label={`Comment on ${post.title}`} placeholder="Write a comment" />
        <S.Button disabled={!text.trim()}>Reply</S.Button>
      </form>
    </S.Comments>
  );
}

function PostItem({ post, username, onUser, onEdit, onDelete }: {
  post: Post; username: string; onUser: (name: string) => void; onEdit: () => void; onDelete: () => void;
}) {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const liked = post.likes.includes(username);
  return (
    <S.PostItem>
      <Avatar name={post.username} />
      <article>
        <p className="meta"><button onClick={() => onUser(post.username)}>@{post.username}</button> <Time iso={post.createdAt} /></p>
        <h2>{post.title}</h2>
        <p className="content">{post.content}</p>
        <div className="actions">
          <S.Icon className="like" aria-pressed={liked} aria-label={`Like, ${post.likes.length}`} onClick={() => dispatch(actions.toggleLike(post.id))}>
            <Heart fill={liked ? "currentColor" : "none"} /> {post.likes.length}
          </S.Icon>
          <S.Icon aria-expanded={open} aria-label={`Comments, ${post.comments.length}`} onClick={() => setOpen(!open)}>
            <MessageCircle /> {post.comments.length}
          </S.Icon>
          {post.username === username && (
            <span>
              <S.Icon onClick={onEdit} aria-label="Edit post"><Pencil /></S.Icon>
              <S.Icon onClick={onDelete} aria-label="Delete post"><Trash2 /></S.Icon>
            </span>
          )}
        </div>
        {open && <Comments post={post} username={username} />}
      </article>
    </S.PostItem>
  );
}

const tabs = { all: "Latest", top: "Most liked", liked: "Liked by you" };
type Tab = keyof typeof tabs;

export function App() {
  const { username, posts } = useSelector((s: State) => s);
  const dispatch = useDispatch();
  const [tab, setTab] = useState<Tab>("all");
  const [author, setAuthor] = useState("");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Post>();
  const [deleting, setDeleting] = useState<Post>();
  if (!username) return <Login />;

  const q = query.trim().toLowerCase();
  let shown = posts.filter((p) =>
    (!author || p.username === author) &&
    (tab !== "liked" || p.likes.includes(username)) &&
    `${p.title} ${p.content} ${p.username}`.toLowerCase().includes(q));
  if (tab === "top") shown = [...shown].sort((a, b) => b.likes.length - a.likes.length);

  const people = [...new Set([username, ...posts.map((p) => p.username)])];
  const count = (name: string) => posts.filter((p) => p.username === name).length;
  const showUser = (name: string) => {
    setAuthor(name === author ? "" : name);
    setTab("all");
    scrollTo(0, 0);
  };
  const logout = () => {
    setAuthor("");
    setQuery("");
    setTab("all");
    dispatch(actions.logout());
  };

  return (
    <>
      <S.Header>
        <img src={logo} alt="CodeLeap" width="1212" height="331" />
        <label>
          <Search aria-hidden="true" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search posts" aria-label="Search posts" />
        </label>
        <S.Icon onClick={logout}><LogOut /> Log out</S.Icon>
      </S.Header>
      <S.Layout>
        <main>
          {author ? (
            <S.Profile>
              <Avatar name={author} size={64} />
              <h1>@{author}</h1>
              <S.Button $quiet onClick={() => setAuthor("")}>Back to all posts</S.Button>
            </S.Profile>
          ) : (
            <S.Composer>
              <Avatar name={username} />
              <div>
                <h1>What did you build today, {username}?</h1>
                <PostForm onDone={() => { setTab("all"); setQuery(""); }} />
              </div>
            </S.Composer>
          )}
          <S.Tabs role="group" aria-label="Show posts">
            {(Object.keys(tabs) as Tab[]).map((t) => (
              <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>{tabs[t]}</button>
            ))}
          </S.Tabs>
          <ul>
            {shown.map((post) => (
              <PostItem key={post.id} post={post} username={username} onUser={showUser} onEdit={() => setEditing(post)} onDelete={() => setDeleting(post)} />
            ))}
          </ul>
          {!shown.length && (
            <S.Empty role="status">
              {q ? `No posts match “${query.trim()}”.` : tab === "liked" ? "Posts you like will show up here." : `@${author} hasn't posted yet.`}
            </S.Empty>
          )}
        </main>
        <aside>
          <h2>People</h2>
          <ul>
            {people.map((name) => (
              <li key={name}>
                <button aria-pressed={author === name} onClick={() => showUser(name)}>
                  <Avatar name={name} size={36} />
                  <span>@{name}{name === username && " (you)"}</span>
                  <small>{count(name)} {count(name) === 1 ? "post" : "posts"}</small>
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </S.Layout>

      {editing && <Modal title="Edit post" onClose={() => setEditing(undefined)}><PostForm post={editing} onDone={() => setEditing(undefined)} /></Modal>}
      {deleting && (
        <Modal title="Delete this post?" onClose={() => setDeleting(undefined)}>
          <S.Form onSubmit={(e) => { e.preventDefault(); dispatch(actions.deletePost(deleting.id)); setDeleting(undefined); }}>
            <p>“{deleting.title}” and its comments will be removed.</p>
            <div>
              <S.Button type="button" $quiet onClick={() => setDeleting(undefined)}>Cancel</S.Button>
              <S.Button>Delete</S.Button>
            </div>
          </S.Form>
        </Modal>
      )}
    </>
  );
}
