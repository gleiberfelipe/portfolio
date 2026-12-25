import { configureStore, createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

export type Post = { id: string; username: string; createdAt: string; title: string; content: string };
export type State = { username: string; posts: Post[] };

const minutesAgo = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();

const initialState = (): State => ({
  username: "",
  posts: [
    { id: "1", username: "marina", createdAt: minutesAgo(12), title: "Small pull requests get better reviews", content: "I started splitting my work into changes of up to 200 lines. Reviews now come back the same day, and the comments are about the idea instead of the formatting." },
    { id: "2", username: "caio", createdAt: minutesAgo(190), title: "What I learned from my first outage", content: "The fix took five minutes. Finding out what had changed took two hours. Now every deploy leaves a note with a link to the diff." },
    { id: "3", username: "renata", createdAt: minutesAgo(1500), title: "Forms deserve more care", content: "Labels that stay visible, errors next to the field and a button that says what it does. It is not glamorous work, but people notice when it is missing." },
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
      state.posts.unshift({ ...payload, id: nanoid(), username: state.username, createdAt: new Date().toISOString() });
    },
    // Only the author can change or remove a post, as the challenge asks.
    updatePost: (state, { payload }: PayloadAction<Pick<Post, "id" | "title" | "content">>) => {
      const post = state.posts.find((p) => p.id === payload.id);
      if (post && post.username === state.username) Object.assign(post, payload);
    },
    deletePost: (state, { payload }: PayloadAction<string>) => {
      state.posts = state.posts.filter((p) => p.id !== payload || p.username !== state.username);
    },
  },
});

export const actions = slice.actions;
export const reducer = slice.reducer;

const KEY = "codeleap:v1";

function load(): State | undefined {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "null") ?? undefined;
  } catch {
    return undefined;
  }
}

// Session storage keeps the login and the posts across reloads, like the original version did.
export const store = configureStore({ reducer, preloadedState: load() });
store.subscribe(() => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(store.getState()));
  } catch {
    // Storage is blocked: the data lasts until the page is closed.
  }
});
