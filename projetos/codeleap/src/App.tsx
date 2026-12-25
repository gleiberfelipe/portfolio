import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useDispatch, useSelector } from "react-redux";
import logo from "./img/logo.webp";
import { actions, type Post, type State } from "./store";
import { Button, Dialog, Form, Header, List, LoginPage, NewPost } from "./style";

function timeAgo(iso: string) {
  const minutes = Math.floor((Date.now() - new Date(iso).getTime()) / 60_000);
  const format = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  if (minutes < 1) return "just now";
  if (minutes < 60) return format.format(-minutes, "minute");
  if (minutes < 1440) return format.format(-Math.floor(minutes / 60), "hour");
  return format.format(-Math.floor(minutes / 1440), "day");
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (ref.current && !ref.current.open) ref.current.showModal();
  }, []);
  return (
    <Dialog ref={ref} onClose={onClose} aria-label={title}>
      <h2>{title}</h2>
      {children}
    </Dialog>
  );
}

function PostForm({ post, onClose }: { post?: Post; onClose: () => void }) {
  const dispatch = useDispatch();
  const [title, setTitle] = useState(post?.title ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const valid = title.trim() && content.trim();
  const save = (e: FormEvent) => {
    e.preventDefault();
    const data = { title: title.trim(), content: content.trim() };
    dispatch(post ? actions.updatePost({ id: post.id, ...data }) : actions.createPost(data));
    onClose();
  };
  return (
    <Modal title={post ? "Edit post" : "What's on your mind?"} onClose={onClose}>
      <Form onSubmit={save}>
        <label>Title <input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
        <label>Content <textarea value={content} onChange={(e) => setContent(e.target.value)} /></label>
        <div>
          <Button disabled={!valid}>{post ? "Save" : "Create post"}</Button>
          <Button type="button" $quiet onClick={onClose}>Cancel</Button>
        </div>
      </Form>
    </Modal>
  );
}

function Login() {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  return (
    <LoginPage>
      <img src={logo} alt="CodeLeap" />
      <Form onSubmit={(e) => { e.preventDefault(); dispatch(actions.login(name.trim())); }}>
        <label>Username <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="username" /></label>
        <Button disabled={!name.trim()}>Enter</Button>
        <small>Demo: any name works. Posts stay in this browser tab.</small>
      </Form>
    </LoginPage>
  );
}

export function App() {
  const { username, posts } = useSelector((s: State) => s);
  const dispatch = useDispatch();
  const [editing, setEditing] = useState<Post | "new">();
  const [deleting, setDeleting] = useState<Post>();
  if (!username) return <Login />;

  return (
    <>
      <Header>
        <img src={logo} alt="CodeLeap" />
        <span>Hello, {username}</span>
        <Button $quiet onClick={() => dispatch(actions.logout())}>Log out</Button>
      </Header>
      <NewPost>
        <h1>New ideas?</h1>
        <Button $quiet onClick={() => setEditing("new")}>Create post</Button>
      </NewPost>
      <List>
        {posts.map((post) => (
          <li key={post.id}>
            <h2>{post.title}</h2>
            <p className="meta"><span>@{post.username}</span><time dateTime={post.createdAt}>{timeAgo(post.createdAt)}</time></p>
            <p className="content">{post.content}</p>
            {post.username === username && (
              <p className="actions">
                <button onClick={() => setEditing(post)}>Edit</button>
                <button onClick={() => setDeleting(post)}>Delete</button>
              </p>
            )}
          </li>
        ))}
      </List>
      {editing && <PostForm post={editing === "new" ? undefined : editing} onClose={() => setEditing(undefined)} />}
      {deleting && (
        <Modal title="Delete this post?" onClose={() => setDeleting(undefined)}>
          <Form onSubmit={(e) => { e.preventDefault(); dispatch(actions.deletePost(deleting.id)); setDeleting(undefined); }}>
            <p>{deleting.title}</p>
            <div>
              <Button>Delete</Button>
              <Button type="button" $quiet onClick={() => setDeleting(undefined)}>Cancel</Button>
            </div>
          </Form>
        </Modal>
      )}
    </>
  );
}
