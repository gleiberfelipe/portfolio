import { configureStore, createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

export type Comment = { id: string; username: string; createdAt: string; content: string };
export type Post = {
  id: string;
  username: string;
  createdAt: string;
  title: string;
  content: string;
  likes: string[];
  comments: Comment[];
};
export type State = { username: string; posts: Post[] };

const minutesAgo = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();

const initialState = (): State => ({
  username: "",
  posts: [
    {
      id: "1", username: "marina", createdAt: minutesAgo(12), title: "Small pull requests get better reviews",
      content: "I started splitting my work into changes of up to 200 lines. Reviews now come back the same day, and the comments are about the idea instead of the formatting.",
      likes: ["caio", "renata", "theo"],
      comments: [
        { id: "1a", username: "theo", createdAt: minutesAgo(9), content: "Same here. The hard part is deciding where to cut." },
        { id: "1b", username: "marina", createdAt: minutesAgo(6), content: "I cut by behaviour: each one has to be safe to ship alone." },
      ],
    },
    {
      id: "2", username: "caio", createdAt: minutesAgo(190), title: "What I learned from my first outage",
      content: "The fix took five minutes. Finding out what had changed took two hours. Now every deploy leaves a note with a link to the diff.",
      likes: ["marina", "theo", "renata", "lia"],
      comments: [{ id: "2a", username: "lia", createdAt: minutesAgo(150), content: "Could you share the template for that note?" }],
    },
    {
      id: "3", username: "lia", createdAt: minutesAgo(420), title: "Turn the keyboard test into a habit",
      content: "Before opening a pull request I unplug the mouse and use the feature once. It takes two minutes and finds something almost every time.",
      likes: ["renata"], comments: [],
    },
    {
      id: "4", username: "renata", createdAt: minutesAgo(1500), title: "Forms deserve more care",
      content: "Labels that stay visible, errors next to the field and a button that says what it does. It is not glamorous work, but people notice when it is missing.",
      likes: ["lia", "marina"],
      comments: [{ id: "4a", username: "caio", createdAt: minutesAgo(1440), content: "And keep what I typed when something fails, please." }],
    },
    {
      id: "5", username: "theo", createdAt: minutesAgo(4400), title: "I deleted 3,000 lines today",
      content: "An old export screen that nobody had opened in a year. The build is faster and nobody noticed, which was the whole point.",
      likes: ["marina", "caio"], comments: [],
    },
  ],
});

const slice = createSlice({
  name: "app",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<string>) => void (state.username = action.payload),
    logout: (state) => void (state.username = ""),
    createPost: (state, { payload }: PayloadAction<Pick<Post, "title" | "content">>) => {
      if (!state.username) return;
      state.posts.unshift({ ...payload, id: nanoid(), username: state.username, createdAt: new Date().toISOString(), likes: [], comments: [] });
    },
    // Only the author can change or remove a post, as the challenge asks.
    updatePost: (state, { payload }: PayloadAction<Pick<Post, "id" | "title" | "content">>) => {
      const post = state.posts.find((p) => p.id === payload.id);
      if (post && post.username === state.username) Object.assign(post, payload);
    },
    deletePost: (state, { payload }: PayloadAction<string>) => {
      state.posts = state.posts.filter((p) => p.id !== payload || p.username !== state.username);
    },
    toggleLike: (state, { payload }: PayloadAction<string>) => {
      const post = state.posts.find((p) => p.id === payload);
      if (!post || !state.username) return;
      post.likes = post.likes.includes(state.username) ? post.likes.filter((u) => u !== state.username) : [...post.likes, state.username];
    },
    addComment: (state, { payload }: PayloadAction<{ postId: string; content: string }>) => {
      if (!state.username) return;
      state.posts.find((p) => p.id === payload.postId)?.comments.push({
        id: nanoid(), username: state.username, createdAt: new Date().toISOString(), content: payload.content,
      });
    },
    deleteComment: (state, { payload }: PayloadAction<{ postId: string; id: string }>) => {
      const post = state.posts.find((p) => p.id === payload.postId);
      if (post) post.comments = post.comments.filter((c) => c.id !== payload.id || c.username !== state.username);
    },
  },
});

export const actions = slice.actions;
export const reducer = slice.reducer;

const KEY = "codeleap:v2";

function load(): State | undefined {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "null") ?? undefined;
  } catch {
    return undefined;
  }
}

export const store = configureStore({ reducer, preloadedState: load() });
store.subscribe(() => {
  try {
    localStorage.setItem(KEY, JSON.stringify(store.getState()));
  } catch {
    // Storage is blocked: the data lasts until the page is closed.
  }
});
