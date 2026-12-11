'use strict';

const stateManagementModule = {
  id: 'state-management',
  title: 'State Management with React',
  description: 'As React applications grow, useState and prop drilling become hard to maintain. This module covers the full progression: when to lift state, the Context API for lightweight global state, Zustand for scalable client state, TanStack Query for server state, optimistic updates, and performance optimization with React.memo, useMemo, and useCallback. By the end, you will know when to use each tool and why.',
  objectives: [
    'Identify when local state, lifted state, context, or a state library is the right choice',
    'Share state across the component tree using the Context API and useContext',
    'Manage state with useReducer for complex, action-based updates',
    'Create and use a Zustand store for lightweight client-side global state',
    'Fetch, cache, and update server data using TanStack Query (React Query)',
    'Implement optimistic updates to make mutations feel instant',
    'Prevent unnecessary renders with React.memo, useMemo, and useCallback',
    'Debug state and performance issues with React DevTools',
  ],
  goals: [
    'Replace prop drilling across three component levels with a Context provider',
    'Implement a useReducer-based shopping cart that handles add, remove, and clear actions',
    'Create a Zustand store for user auth state shared by header and route guards',
    'Use useQuery to fetch notes from the API with loading and error states',
    'Use useMutation to create a note with optimistic updates and rollback on error',
    'Memoize an expensive filter function so it only runs when its inputs change',
    'Inspect component renders in React DevTools Profiler and find the most-rendered component',
    'Explain the difference between client state and server state and why they need different tools',
  ],
  project: {
    name: 'Notes App — Full State',
    description: 'Build the complete Notes App React frontend: auth state in Zustand, notes fetched and cached by TanStack Query, optimistic note creation, and React.memo on the note list.',
  },
  lessons: [
    {
      id: 'state-management-1',
      title: 'Lesson 1: The State Problem',
      content: `React applications start simple: each component owns its state. But as apps grow, state management becomes the central challenge.

THE THREE STATE PROBLEMS

1. PROP DRILLING
   State lives in a parent and must be passed down through many layers of children that do not need it themselves.

   <App>              ← owns user
     <Header user />  ← just passes user down
       <Avatar user />  ← finally uses user

   Solution: lift the state to the nearest common ancestor, or use Context.

2. SHARED STATE
   Two unrelated components (sibling or cousin) need the same state. Neither is an ancestor of the other.

   <App>
     <NoteList />    ← needs currentUser
     <NoteEditor />  ← also needs currentUser

   Solution: lift state to <App>, or use Context / global store.

3. SERVER STATE
   Server state (API data) is fundamentally different from client state:
   - It is asynchronous (must fetch)
   - It becomes stale (must re-fetch)
   - Multiple components often need the same data
   - Mutations must stay in sync with the cache

   Solution: TanStack Query (React Query), SWR, or Apollo.

CHOOSING THE RIGHT TOOL
  Local useState:          one component, simple toggle, form input
  Lifted state:            two or three components, shallow hierarchy
  Context API:             app-wide settings (theme, auth, language) that change rarely
  Zustand:                 client UI state shared across many components (cart, modal, tabs)
  TanStack Query:          any data that comes from the server

A COMMON MISTAKE
  Putting server data in useState or even Zustand.
  You end up reimplementing caching, loading states, stale-while-revalidate — all features TanStack Query provides for free.
  Rule: if the data lives on the server, do not store it in client state. Use TanStack Query.

THE NOTES APP STATE MAP
  Client state (Zustand):
    - currentUser (email, token) — set on login, cleared on logout
    - sidebarOpen (boolean) — mobile sidebar toggle

  Server state (TanStack Query):
    - notes list — fetched from GET /notes
    - single note — fetched from GET /notes/:id
    - Mutations: create, update, delete note`,
      quiz: [
        {
          question: 'You have a theme toggle button in the Header and a ThemeConsumer 5 levels deep in the component tree. What is the best way to share the theme?',
          options: [
            'Pass theme as a prop through all 5 levels — prop drilling keeps data flow explicit',
            'Use the Context API — theme is a global UI preference that changes rarely and needs to be accessible anywhere in the tree without prop drilling',
            'Store the theme in localStorage and read it in every component with a useEffect',
            'Use useState in the nearest ancestor of both components',
          ],
          answer: 1,
        },
        {
          question: 'What makes server state different from client state?',
          options: [
            'Server state is a string; client state is an object',
            'Server state is remote, asynchronous, shared across users, and becomes stale — it has fundamentally different synchronization requirements than local UI state like "is the sidebar open"',
            'Server state can only be read, not written — mutations are always client-side',
            'Server state requires a backend API; client state does not',
          ],
          answer: 1,
        },
        {
          question: 'You put the full notes list in Zustand and manually refresh it after every mutation. What problem does TanStack Query solve that you are reimplementing?',
          options: [
            'TanStack Query prevents race conditions in Zustand stores',
            'TanStack Query provides caching, background refetching, stale-while-revalidate, deduplication, loading/error states, and cache invalidation — the infrastructure for server state that you would otherwise build yourself',
            'TanStack Query automatically generates TypeScript types from your API responses',
            'TanStack Query stores data in IndexedDB for offline access',
          ],
          answer: 1,
        },
        {
          question: 'At what point should you replace prop drilling with a Context or state library?',
          options: [
            'Whenever props are passed more than once',
            'When intermediate components pass props they do not use themselves (they just relay them), and when that creates brittleness — adding a new child breaks the chain of props',
            'As soon as you have more than 10 components in the app',
            'Only when performance benchmarks show prop drilling is slow',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 1,
        projectStepLabel: 'Map out the state for the Notes App',
        prompt: 'Draw (or write as a code comment) the full state map for the Notes App: (1) list all state variables; (2) for each, classify it as local/lifted/context/Zustand/TanStack Query; (3) identify which components need each piece of state; (4) identify the two biggest places where prop drilling would become a problem without Context or a store.',
        starterCode: `// Notes App State Map
// ==================

// CLIENT STATE (non-server data)
// - currentUser: { email, token }
//   Type: _______________  (local / lifted / context / Zustand)
//   Needed by: _______________

// - sidebarOpen: boolean (mobile)
//   Type: _______________
//   Needed by: _______________

// SERVER STATE (API data)
// - notes list: Note[]
//   Tool: _______________  (useState / TanStack Query / Zustand)
//   Fetched by: _______________

// - selectedNote: Note | null
//   Tool: _______________

// PROP DRILLING RISKS (where would it hurt most without Context?)
// 1.
// 2.`,
        solution: `// Notes App State Map
// ==================

// currentUser: { email, token }
//   Type: Zustand (shared by Header, NoteList auth check, route guards, API calls)
//   Needed by: Header (display name), NoteEditor (send token), route guard

// sidebarOpen: boolean
//   Type: Zustand or lifted to App (shared by Header button and Sidebar visibility)

// notes list
//   Tool: TanStack Query useQuery (auto-caches, refetches in background, loading/error states)
//   Fetched by: NoteList component; invalidated by NoteEditor on save/delete

// selectedNote
//   Tool: Local useState in App or URL param (router) — single piece of UI state

// PROP DRILLING RISKS:
// 1. currentUser would need to pass through App → Layout → Header → Avatar
//    without Layout needing it — Zustand/Context prevents the intermediate pass
// 2. After creating/deleting a note, the NoteList must refetch —
//    prop drilling a "refetch" callback from NoteList up through App and down
//    to NoteEditor is fragile; TanStack Query cache invalidation handles this cleanly`,
      },
    },
    {
      id: 'state-management-2',
      title: 'Lesson 2: Context API and useReducer',
      content: `The Context API lets you share values across the component tree without prop drilling. It is built into React — no library needed. useReducer is a good companion for managing state that changes through discrete actions.

CONTEXT API
  // 1. Create the context
  const ThemeContext = React.createContext('light');

  // 2. Provide it at the top level
  function App() {
    const [theme, setTheme] = useState('light');
    return (
      <ThemeContext.Provider value={{ theme, setTheme }}>
        <Layout />
      </ThemeContext.Provider>
    );
  }

  // 3. Consume it anywhere in the tree
  function ThemeToggle() {
    const { theme, setTheme } = useContext(ThemeContext);
    return (
      <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
        {theme === 'light' ? 'Dark mode' : 'Light mode'}
      </button>
    );
  }

CUSTOM CONTEXT HOOK PATTERN
  // authContext.js
  const AuthContext = React.createContext(null);

  export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    const login = async (email, password) => {
      const { data } = await api.post('/auth/login', { email, password });
      setUser(data.user);
      localStorage.setItem('token', data.token);
    };

    const logout = () => {
      setUser(null);
      localStorage.removeItem('token');
    };

    return (
      <AuthContext.Provider value={{ user, login, logout }}>
        {children}
      </AuthContext.Provider>
    );
  }

  // Custom hook — simpler import, better error message if used outside provider
  export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
    return ctx;
  }

USEREDUCER — FOR ACTION-BASED STATE
  const initialState = { items: [], total: 0 };

  function cartReducer(state, action) {
    switch (action.type) {
      case 'ADD_ITEM':
        return {
          items: [...state.items, action.payload],
          total: state.total + action.payload.price,
        };
      case 'REMOVE_ITEM':
        const item = state.items.find(i => i.id === action.payload);
        return {
          items: state.items.filter(i => i.id !== action.payload),
          total: state.total - item.price,
        };
      case 'CLEAR':
        return initialState;
      default:
        throw new Error('Unknown action: ' + action.type);
    }
  }

  function Cart() {
    const [state, dispatch] = useReducer(cartReducer, initialState);
    return (
      <button onClick={() => dispatch({ type: 'ADD_ITEM', payload: { id: 1, price: 9.99 } })}>
        Add
      </button>
    );
  }

WHEN NOT TO USE CONTEXT
  Contexts cause re-renders for every consumer whenever the value changes.
  If the context value changes frequently (every keystroke), all consumers re-render.
  For frequently-changing state, prefer Zustand (which supports selective subscriptions).`,
      quiz: [
        {
          question: 'What happens to all consumers of a Context when its value changes?',
          options: [
            'Only consumers that read the specific changed property re-render',
            'All components that call useContext(SomeContext) re-render, even if the part of the value they use did not change',
            'Only the component that called Provider re-renders',
            'No re-renders occur — Context updates are batched with the next animation frame',
          ],
          answer: 1,
        },
        {
          question: 'What is the advantage of exporting a custom useAuth hook instead of exporting AuthContext directly?',
          options: [
            'Custom hooks prevent the context value from being mutated by consumers',
            'The custom hook can throw a helpful error if used outside AuthProvider, and it simplifies imports — consumers call useAuth() instead of useContext(AuthContext)',
            'Custom hooks are required for context to work with React 18\'s concurrent features',
            'Exporting the context directly causes a memory leak',
          ],
          answer: 1,
        },
        {
          question: 'What is the main reason to use useReducer instead of useState for a shopping cart?',
          options: [
            'useState cannot hold array values',
            'useReducer centralizes all state transitions in one pure function (the reducer), making complex, multi-action state changes predictable and testable',
            'useReducer is O(1); useState re-computes state from scratch on every render',
            'useReducer works with the Context API; useState does not',
          ],
          answer: 1,
        },
        {
          question: 'You have a search input that updates on every keystroke and the value is in a Context. What problem can this cause?',
          options: [
            'The input will debounce automatically due to Context batching',
            'Every keystroke causes all Context consumers to re-render — if many components subscribe to the context, this causes excessive re-renders and poor performance',
            'Context values cannot be strings, so the search term cannot be stored there',
            'The input loses focus after each keystroke because the Context re-renders the input element',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 2,
        projectStepLabel: 'Build a cart with Context + useReducer',
        prompt: 'Create CartContext.js with a CartProvider that uses useReducer to manage cart state. The reducer handles: ADD_ITEM (add item to items array, increase total), REMOVE_ITEM (remove by id, decrease total), CLEAR (reset to empty). Export a useCart hook. Create a CartDisplay component that shows item count. Create an AddToCart button that dispatches ADD_ITEM. Wrap the app in CartProvider.',
        starterCode: `// CartContext.js
import React, { useReducer, useContext } from 'react';

const initialState = { items: [], total: 0 };

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM':
      // return new state with item added and total updated
    case 'REMOVE_ITEM':
      // return new state with item removed and total updated
    case 'CLEAR':
      return initialState;
    default:
      throw new Error('Unknown action: ' + action.type);
  }
}

const CartContext = React.createContext(null);

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  // return context, throw if outside provider
}`,
        solution: `// CartContext.js
import React, { useReducer, useContext } from 'react';

const initialState = { items: [], total: 0 };

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM':
      return {
        items: [...state.items, action.payload],
        total: state.total + action.payload.price,
      };
    case 'REMOVE_ITEM': {
      const item = state.items.find(i => i.id === action.payload);
      return {
        items: state.items.filter(i => i.id !== action.payload),
        total: state.total - (item ? item.price : 0),
      };
    }
    case 'CLEAR':
      return initialState;
    default:
      throw new Error('Unknown action: ' + action.type);
  }
}

const CartContext = React.createContext(null);

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
}`,
      },
    },
    {
      id: 'state-management-3',
      title: 'Lesson 3: Zustand for Client State',
      content: `Zustand is a lightweight state management library that offers the simplicity of useState with the global accessibility of Redux, without the boilerplate. It is the go-to choice for client UI state in modern React apps.

INSTALL
  npm install zustand

CREATING A STORE
  // stores/authStore.js
  import { create } from 'zustand';

  const useAuthStore = create((set, get) => ({
    // State
    user: null,
    token: null,

    // Actions
    login: (user, token) => set({ user, token }),
    logout: () => set({ user: null, token: null }),
    isAuthenticated: () => !!get().token,
  }));

  export default useAuthStore;

USING THE STORE
  // Header component
  import useAuthStore from '../stores/authStore';

  function Header() {
    const user  = useAuthStore(state => state.user);
    const logout = useAuthStore(state => state.logout);

    if (!user) return null;
    return (
      <header>
        <span>{user.email}</span>
        <button onClick={logout}>Sign out</button>
      </header>
    );
  }

SELECTIVE SUBSCRIPTIONS (KEY FEATURE)
  // Only re-renders when user changes — not when other state changes
  const user = useAuthStore(state => state.user);

  // This would re-render on ANY store change:
  const store = useAuthStore();  // avoid this pattern

PERSISTING STATE TO LOCALSTORAGE
  import { create } from 'zustand';
  import { persist } from 'zustand/middleware';

  const useAuthStore = create(
    persist(
      (set, get) => ({
        user: null,
        token: null,
        login: (user, token) => set({ user, token }),
        logout: () => set({ user: null, token: null }),
      }),
      { name: 'auth-storage' }  // localStorage key
    )
  );

  // Now the store is rehydrated from localStorage on page load.

ASYNC ACTIONS
  const useNotesStore = create((set, get) => ({
    notes: [],
    loading: false,
    error: null,

    fetchNotes: async () => {
      set({ loading: true, error: null });
      try {
        const res = await fetch('/api/notes', {
          headers: { Authorization: 'Bearer ' + get().token },
        });
        const data = await res.json();
        set({ notes: data, loading: false });
      } catch (err) {
        set({ error: err.message, loading: false });
      }
    },
  }));

NOTE: For server data (notes list, user profile, etc.), prefer TanStack Query over storing it in Zustand. The example above is to show async Zustand; in the real Notes App the notes list lives in TanStack Query.

ZUSTAND vs CONTEXT
  Context: good for global values that change rarely (theme, locale)
  Zustand: good for state that changes frequently; supports selective subscriptions; no extra Provider component needed`,
      quiz: [
        {
          question: 'What is the purpose of the selector function in useAuthStore(state => state.user)?',
          options: [
            'It filters which users are allowed to access the store',
            'It tells Zustand to re-render this component only when state.user changes — without it, the component would re-render on every store update',
            'It retrieves a computed value derived from the state',
            'It is required by TypeScript to infer the return type of the hook',
          ],
          answer: 1,
        },
        {
          question: 'You call set({ user: newUser }) in a Zustand action. What happens to the other store values?',
          options: [
            'All other values are reset to their initial values',
            'Zustand shallowly merges the new object — only the specified keys change; other keys (like token) are preserved',
            'An error is thrown because you must pass the full state object to set()',
            'The store creates a new snapshot with only the user field',
          ],
          answer: 1,
        },
        {
          question: 'You wrap a Zustand store with the persist middleware and set name: "auth-storage". Where is the state stored?',
          options: [
            'In a React context provider that persists between renders',
            'In localStorage under the key "auth-storage" — the store rehydrates from localStorage when the page loads',
            'In sessionStorage, which is cleared when the tab closes',
            'In an IndexedDB database for larger storage capacity',
          ],
          answer: 1,
        },
        {
          question: 'When should you NOT store data in Zustand?',
          options: [
            'When the data is a boolean or string — Zustand only handles complex objects',
            'When the data comes from a server and needs caching, background refetching, and cache invalidation — that is server state; use TanStack Query instead',
            'When more than 5 components need the same data',
            'When the data needs to persist across page reloads',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 3,
        projectStepLabel: 'Build the auth store with Zustand',
        prompt: 'Create stores/authStore.js using Zustand with the persist middleware. The store should have: user (null initially), token (null), login(user, token) action that sets both and stores to localStorage, logout() action that clears both. Create a useIsAuthenticated() derived hook that returns true if token is set. Use the store in a Header component that shows the user\'s email and a logout button, and re-renders only when user changes.',
        starterCode: `// stores/authStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      // login action
      // logout action
    }),
    { name: 'auth-storage' }
  )
);

export default useAuthStore;

// Derived hook
export function useIsAuthenticated() {
  // return true if token is set
}

// Header.jsx
import useAuthStore from '../stores/authStore';

function Header() {
  // subscribe only to user, not the whole store
  // show user.email and a logout button
}`,
        solution: `// stores/authStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      login: (user, token) => set({ user, token }),
      logout: () => set({ user: null, token: null }),
    }),
    { name: 'auth-storage' }
  )
);

export default useAuthStore;

export function useIsAuthenticated() {
  return useAuthStore(state => !!state.token);
}

// Header.jsx
import useAuthStore from '../stores/authStore';

function Header() {
  const user   = useAuthStore(state => state.user);
  const logout = useAuthStore(state => state.logout);

  return (
    <header>
      {user && (
        <>
          <span>{user.email}</span>
          <button onClick={logout}>Sign out</button>
        </>
      )}
    </header>
  );
}`,
      },
    },
    {
      id: 'state-management-4',
      title: 'Lesson 4: TanStack Query — Server State',
      content: `TanStack Query (formerly React Query) is the de-facto standard for server state in React. It handles caching, background refetching, loading and error states, deduplication, and cache invalidation — all the infrastructure you would otherwise build by hand.

INSTALL
  npm install @tanstack/react-query

SETUP
  // main.jsx (or index.jsx)
  import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,  // data is fresh for 60 seconds before background refetch
        retry: 1,           // retry failed requests once
      },
    },
  });

  root.render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  );

USEQUERY — FETCHING DATA
  import { useQuery } from '@tanstack/react-query';
  import { fetchNotes } from '../api/notes';

  function NoteList() {
    const { data: notes, isLoading, isError, error } = useQuery({
      queryKey: ['notes'],          // cache key — must be unique per data shape
      queryFn: fetchNotes,          // async function that returns data
    });

    if (isLoading) return <p aria-live="polite">Loading notes...</p>;
    if (isError)   return <p role="alert">Error: {error.message}</p>;

    return (
      <ul>
        {notes.map(note => <li key={note.id}>{note.title}</li>)}
      </ul>
    );
  }

THE QUERY FUNCTION
  // api/notes.js
  import useAuthStore from '../stores/authStore';

  const API = 'http://localhost:3000';

  export const fetchNotes = async () => {
    const token = useAuthStore.getState().token;
    const res = await fetch(\`\${API}/notes\`, {
      headers: { Authorization: \`Bearer \${token}\` },
    });
    if (!res.ok) throw new Error('Failed to fetch notes');
    return res.json();
  };

QUERY KEYS — HOW CACHING WORKS
  queryKey: ['notes']             — all notes (list)
  queryKey: ['notes', noteId]     — a specific note
  queryKey: ['notes', { search }] — filtered notes list

  When you invalidate ['notes'], it refetches any query whose key starts with 'notes'.
  TanStack Query caches each unique key separately.

BACKGROUND REFETCHING
  TanStack Query automatically refetches when:
  - The window regains focus (user switches tabs and comes back)
  - The network reconnects after going offline
  - staleTime has elapsed and a component with the query re-mounts

  To disable refetch on focus (useful in some apps):
  defaultOptions: { queries: { refetchOnWindowFocus: false } }`,
      quiz: [
        {
          question: 'What is a queryKey and why is it important?',
          options: [
            'The API endpoint URL — TanStack Query derives the cache key from the URL automatically',
            'A unique identifier for the cache entry — queries with the same key share cached data; changing the key (e.g., adding a noteId) creates a separate cache entry',
            'A database primary key that links the React cache to the server database',
            'A React ref that points to the DOM element displaying the query result',
          ],
          answer: 1,
        },
        {
          question: 'What does staleTime: 60000 mean?',
          options: [
            'The query will time out and throw an error if it takes longer than 60 seconds',
            'The cached data is considered fresh for 60 seconds — during that time, TanStack Query serves the cache without triggering a background refetch',
            'The query retries for up to 60 seconds before marking the data as stale',
            'Components unmount and remount every 60 seconds to get fresh data',
          ],
          answer: 1,
        },
        {
          question: 'What must a queryFn do to trigger TanStack Query\'s error handling (isError: true)?',
          options: [
            'Return { error: true } from the function',
            'Throw an error or return a rejected Promise — TanStack Query treats thrown errors as failures and sets isError accordingly',
            'Set the HTTP status to 4xx or 5xx — the status code is checked automatically',
            'Call queryClient.setQueryError() with the error object',
          ],
          answer: 1,
        },
        {
          question: 'You have queryKey: ["notes", { search: "hello" }]. What happens if the search changes to "world"?',
          options: [
            'TanStack Query updates the existing cache entry in-place with the new search results',
            'TanStack Query creates a new cache entry for ["notes", { search: "world" }] and fetches fresh data, keeping the "hello" cache for when the user returns to that search',
            'The query throws an error because queryKey contents must remain constant',
            'The old cache is invalidated and the new search result replaces it in the same cache slot',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 4,
        projectStepLabel: 'Fetch notes with TanStack Query',
        prompt: 'Set up QueryClient and QueryClientProvider in main.jsx (staleTime: 60000, retry: 1). Create api/notes.js with a fetchNotes function that calls GET /notes with the auth token from the Zustand store. Build a NoteList component that uses useQuery with queryKey: ["notes"]. Show a loading spinner (with aria-live), an error message (with role="alert"), and the list of notes with their titles.',
        starterCode: `// main.jsx — wrap app in QueryClientProvider
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1 } },
});

// Wrap <App /> in <QueryClientProvider client={queryClient}>

// api/notes.js
import useAuthStore from '../stores/authStore';

export const fetchNotes = async () => {
  // get token from authStore
  // fetch GET /notes with Authorization header
  // throw if !res.ok
  // return parsed JSON
};

// NoteList.jsx
import { useQuery } from '@tanstack/react-query';
import { fetchNotes } from '../api/notes';

function NoteList() {
  const { data: notes, isLoading, isError, error } = useQuery({
    queryKey: [],  // fill in
    queryFn: undefined,  // fill in
  });

  // render loading, error, or list
}`,
        solution: `// main.jsx
const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1 } },
});
root.render(
  <QueryClientProvider client={queryClient}><App /></QueryClientProvider>
);

// api/notes.js
import useAuthStore from '../stores/authStore';
export const fetchNotes = async () => {
  const token = useAuthStore.getState().token;
  const res = await fetch('/api/notes', {
    headers: { Authorization: \`Bearer \${token}\` },
  });
  if (!res.ok) throw new Error('Failed to fetch notes');
  return res.json();
};

// NoteList.jsx
function NoteList() {
  const { data: notes, isLoading, isError, error } = useQuery({
    queryKey: ['notes'],
    queryFn: fetchNotes,
  });
  if (isLoading) return <p aria-live="polite">Loading notes...</p>;
  if (isError)   return <p role="alert">Error: {error.message}</p>;
  return (
    <ul>
      {notes.map(note => <li key={note._id}>{note.title}</li>)}
    </ul>
  );
}`,
      },
    },
    {
      id: 'state-management-5',
      title: 'Lesson 5: Mutations and Cache Invalidation',
      content: `useMutation handles create, update, and delete operations. After a mutation, you invalidate the relevant query cache so the UI reflects the new state. TanStack Query refetches automatically.

USEMUTATION — CREATING DATA
  import { useMutation, useQueryClient } from '@tanstack/react-query';

  const createNote = async (noteData) => {
    const token = useAuthStore.getState().token;
    const res = await fetch('/api/notes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: \`Bearer \${token}\`,
      },
      body: JSON.stringify(noteData),
    });
    if (!res.ok) throw new Error('Failed to create note');
    return res.json();
  };

  function NoteEditor() {
    const queryClient = useQueryClient();

    const mutation = useMutation({
      mutationFn: createNote,
      onSuccess: () => {
        // Invalidate the notes list — TanStack Query refetches it
        queryClient.invalidateQueries({ queryKey: ['notes'] });
      },
      onError: (err) => {
        announce('Failed to save note: ' + err.message);
      },
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      mutation.mutate({ title, body, tags });
    };

    return (
      <form onSubmit={handleSubmit}>
        <input value={title} onChange={e => setTitle(e.target.value)} />
        <button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? 'Saving...' : 'Save Note'}
        </button>
        {mutation.isError && (
          <p role="alert">{mutation.error.message}</p>
        )}
      </form>
    );
  }

OPTIMISTIC UPDATES
  Instead of waiting for the server, update the cache immediately and roll back if the request fails.

  const mutation = useMutation({
    mutationFn: createNote,
    onMutate: async (newNote) => {
      // Cancel any outgoing refetches for notes
      await queryClient.cancelQueries({ queryKey: ['notes'] });

      // Snapshot current cache
      const previousNotes = queryClient.getQueryData(['notes']);

      // Optimistically add the new note
      queryClient.setQueryData(['notes'], (old) => [
        { ...newNote, _id: 'temp-' + Date.now(), createdAt: new Date() },
        ...old,
      ]);

      // Return snapshot for rollback
      return { previousNotes };
    },
    onError: (err, newNote, context) => {
      // Roll back to the snapshot
      queryClient.setQueryData(['notes'], context.previousNotes);
    },
    onSettled: () => {
      // Always refetch after mutation to sync with server
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

DELETE MUTATION
  const deleteMutation = useMutation({
    mutationFn: async (noteId) => {
      const token = useAuthStore.getState().token;
      const res = await fetch(\`/api/notes/\${noteId}\`, {
        method: 'DELETE',
        headers: { Authorization: \`Bearer \${token}\` },
      });
      if (!res.ok) throw new Error('Delete failed');
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notes'] }),
  });`,
      quiz: [
        {
          question: 'What does queryClient.invalidateQueries({ queryKey: ["notes"] }) do?',
          options: [
            'Deletes the cached notes data permanently',
            'Marks the notes cache as stale and triggers a background refetch for any mounted components that have that query',
            'Cancels any in-flight fetch requests for the notes query',
            'Removes the queryKey from the registry so future queries for notes are ignored',
          ],
          answer: 1,
        },
        {
          question: 'In an optimistic update, what does onMutate return and why?',
          options: [
            'The new data to display — TanStack Query uses it to update the cache directly',
            'A context object containing a snapshot of the previous cache — if onError fires, the snapshot is passed to onError as the third argument so you can roll back the cache',
            'The mutation function arguments so they can be retried',
            'A cleanup function that TanStack Query calls when the mutation resolves',
          ],
          answer: 1,
        },
        {
          question: 'Why do you call queryClient.cancelQueries() inside onMutate?',
          options: [
            'To prevent the mutation from interfering with other mutations',
            'To cancel any outgoing refetches that might overwrite the optimistic update you are about to apply — a background refetch completing after your optimistic update would put the old data back',
            'To improve performance by reducing the number of concurrent requests',
            'cancelQueries is required before setQueryData or it throws an error',
          ],
          answer: 1,
        },
        {
          question: 'Your mutation has onSuccess that invalidates the cache. Why do optimistic updates still call onSettled to invalidate?',
          options: [
            'onSuccess does not fire after optimistic updates',
            'onSettled runs after both success and error — it ensures the cache is always synced with the server even if onError fires, without needing to duplicate invalidation in both callbacks',
            'onSettled runs only on the client; onSuccess runs on the server',
            'The difference is that onSettled waits for all in-flight requests to complete before invalidating',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 5,
        projectStepLabel: 'Add note creation with optimistic updates',
        prompt: 'Create a NoteEditor component with a form (title, body inputs). Use useMutation to call POST /api/notes. Implement optimistic updates: in onMutate, cancel in-flight queries, snapshot the cache, optimistically prepend the new note. In onError, roll back using the snapshot. In onSettled, invalidate ["notes"]. Disable the submit button while isPending. Show an error message on failure.',
        starterCode: `import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import useAuthStore from '../stores/authStore';

async function createNote(noteData) {
  const token = useAuthStore.getState().token;
  const res = await fetch('/api/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: \`Bearer \${token}\` },
    body: JSON.stringify(noteData),
  });
  if (!res.ok) throw new Error('Failed to create note');
  return res.json();
}

function NoteEditor() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createNote,
    onMutate: async (newNote) => {
      // cancel in-flight refetches
      // snapshot current cache
      // optimistically prepend new note
      // return snapshot
    },
    onError: (err, newNote, context) => {
      // roll back
    },
    onSettled: () => {
      // invalidate
    },
  });

  // form JSX with submit handler, disabled state, error display
}`,
        solution: `function NoteEditor() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createNote,
    onMutate: async (newNote) => {
      await queryClient.cancelQueries({ queryKey: ['notes'] });
      const previousNotes = queryClient.getQueryData(['notes']);
      queryClient.setQueryData(['notes'], old => [
        { ...newNote, _id: 'temp-' + Date.now(), createdAt: new Date() },
        ...(old || []),
      ]);
      return { previousNotes };
    },
    onError: (err, _note, context) => {
      queryClient.setQueryData(['notes'], context.previousNotes);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    mutation.mutate({ title, body });
    setTitle(''); setBody('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={e => setTitle(e.target.value)} required />
      <textarea value={body} onChange={e => setBody(e.target.value)} />
      <button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? 'Saving...' : 'Save'}
      </button>
      {mutation.isError && <p role="alert">{mutation.error.message}</p>}
    </form>
  );
}`,
      },
    },
    {
      id: 'state-management-6',
      title: 'Lesson 6: Performance — memo, useMemo, useCallback',
      content: `React re-renders a component whenever its state or props change. Usually this is fast and fine. But when a component does expensive work or renders a large list, you need to prevent unnecessary re-renders with memoization.

REACT.MEMO — SKIP RE-RENDERS FOR UNCHANGED PROPS
  const NoteCard = React.memo(function NoteCard({ note, onSelect }) {
    return (
      <div onClick={() => onSelect(note._id)}>
        <h3>{note.title}</h3>
      </div>
    );
  });

  React.memo does a shallow comparison of props. If the note object and onSelect function are the same reference as the previous render, NoteCard skips re-rendering.

USEMEMO — MEMOIZE EXPENSIVE COMPUTATIONS
  function NoteList({ notes, search }) {
    // Without useMemo: re-runs on EVERY render of NoteList
    const filtered = useMemo(
      () => notes.filter(n => n.title.toLowerCase().includes(search.toLowerCase())),
      [notes, search]  // only re-compute when notes or search changes
    );

    return <ul>{filtered.map(n => <NoteCard key={n._id} note={n} />)}</ul>;
  }

  When to use:
  - Filtering/sorting/transforming large arrays
  - Expensive calculations (parsing, cryptography, complex math)
  - Creating objects/arrays passed as props to memoized child components

  When NOT to use:
  - Simple values (a string, a small number) — the memoization overhead costs more than the savings
  - Operations that are fast enough to run every render

USECALLBACK — STABLE FUNCTION REFERENCES
  React.memo only helps if the props it receives are stable references.
  Arrow functions inside JSX create a new function reference on every render.

  // BAD — new function reference on every render, breaks NoteCard's React.memo
  <NoteCard onSelect={(id) => setSelectedId(id)} />

  // GOOD — stable reference with useCallback
  const handleSelect = useCallback((id) => {
    setSelectedId(id);
  }, []);  // empty deps: never changes

  <NoteCard onSelect={handleSelect} />

THE COMBINATION
  // Parent
  const handleSelect = useCallback((id) => setSelected(id), []);
  const filtered = useMemo(
    () => notes.filter(n => matchesSearch(n, search)),
    [notes, search]
  );

  // Child
  const NoteCard = React.memo(({ note, onSelect }) => { ... });

REACT DEVTOOLS PROFILER
  Open React DevTools → Profiler tab → Record → interact with the app → Stop.
  Look for:
  - Components that render too often (highlighted in flame chart)
  - Renders that show "Re-rendered because a hook changed" vs "Re-rendered because parent rendered"
  - The most expensive components (tall bars in the flame chart)

THE GOLDEN RULE
  Do not over-optimize. Measure first, then optimize.
  React is fast. useMemo and useCallback have their own overhead.
  Only add them when the Profiler shows a real problem.`,
      quiz: [
        {
          question: 'React.memo wraps NoteCard. The parent re-renders with the same notes array and a new inline arrow function for onSelect. Does NoteCard re-render?',
          options: [
            'No — React.memo prevents all re-renders when the parent re-renders',
            'Yes — the new arrow function is a different reference on every render; shallow comparison sees it as changed, so NoteCard re-renders despite React.memo',
            'No — React.memo compares function bodies, not references',
            'Yes, but only if the note object reference also changed',
          ],
          answer: 1,
        },
        {
          question: 'What is the dependency array in useMemo(() => ..., [notes, search]) for?',
          options: [
            'It limits how many notes are displayed',
            'It tells React when to re-run the memoized function — the function only re-runs when notes or search changes; between changes, React returns the previous cached value',
            'It injects the notes and search values into the memoized function\'s scope',
            'It is a performance hint that React can ignore if it needs to free memory',
          ],
          answer: 1,
        },
        {
          question: 'You memoize const double = useMemo(() => n * 2, [n]) where n is a prop. When should you NOT use useMemo here?',
          options: [
            'When n is a large number',
            'When the computation (n * 2) is trivially cheap — the overhead of useMemo (storing the cache, comparing deps) costs more than just computing n * 2 on every render',
            'When n changes frequently',
            'When the component is wrapped in React.memo',
          ],
          answer: 1,
        },
        {
          question: 'What does the React DevTools Profiler show that helps identify unnecessary re-renders?',
          options: [
            'Network requests and their latency',
            'A flame chart showing which components rendered, how long each took, and why they re-rendered — letting you find the most-rendered or most-expensive components',
            'The list of all useEffect calls and their cleanup functions',
            'Memory usage over time for each component\'s state',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 6,
        projectStepLabel: 'Optimize the NoteList with memo and useMemo',
        prompt: 'Wrap NoteCard in React.memo. In NoteList, use useMemo to filter and sort the notes (filter by search, sort by newest). Use useCallback to create a stable onSelect handler passed to NoteCard. Open React DevTools Profiler, record an interaction (typing in the search box), and confirm that NoteCard components whose notes match the previous filter do not re-render.',
        starterCode: `import React, { useState, useMemo, useCallback } from 'react';

// NoteCard — wrap with React.memo
function NoteCard({ note, onSelect }) {
  return (
    <div
      tabIndex={0}
      role="button"
      onClick={() => onSelect(note._id)}
      onKeyDown={e => e.key === 'Enter' && onSelect(note._id)}
    >
      <h3>{note.title}</h3>
      <time>{new Date(note.createdAt).toLocaleDateString()}</time>
    </div>
  );
}

// NoteList — add useMemo for filtering/sorting and useCallback for handler
function NoteList({ notes, search, onSelectNote }) {
  // 1. Memoize the filtered + sorted list
  const filtered = /* useMemo ... */ notes;

  // 2. Stable onSelect callback
  const handleSelect = /* useCallback ... */ onSelectNote;

  return (
    <ul>
      {filtered.map(note => (
        <NoteCard key={note._id} note={note} onSelect={handleSelect} />
      ))}
    </ul>
  );
}`,
        solution: `import React, { useMemo, useCallback } from 'react';

const NoteCard = React.memo(function NoteCard({ note, onSelect }) {
  return (
    <div
      tabIndex={0}
      role="button"
      onClick={() => onSelect(note._id)}
      onKeyDown={e => e.key === 'Enter' && onSelect(note._id)}
      aria-label={\`Open note: \${note.title}\`}
    >
      <h3>{note.title}</h3>
      <time>{new Date(note.createdAt).toLocaleDateString()}</time>
    </div>
  );
});

function NoteList({ notes, search, onSelectNote }) {
  const filtered = useMemo(
    () => (notes || [])
      .filter(n => n.title.toLowerCase().includes((search || '').toLowerCase()))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [notes, search]
  );

  const handleSelect = useCallback((id) => {
    onSelectNote(id);
  }, [onSelectNote]);

  return (
    <ul aria-label="Notes">
      {filtered.map(note => (
        <NoteCard key={note._id} note={note} onSelect={handleSelect} />
      ))}
    </ul>
  );
}`,
      },
    },
    {
      id: 'state-management-7',
      title: 'Lesson 7: Patterns and Best Practices',
      content: `As your application grows, state management can become complex. These patterns keep it maintainable.

COLOCATE STATE WITH ITS CONSUMER
  State should live as close as possible to where it is used.
  Only lift state when two or more components need it.
  Do not put everything in global state just because you can.

  // BAD — form field state in a global Zustand store
  const useFormStore = create(() => ({ title: '', body: '' }));

  // GOOD — local useState in the form component
  function NoteEditor() {
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
  }

SEPARATE CONCERNS CLEARLY
  Auth state → Zustand (persisted)
  UI state (sidebar, modal) → Zustand or lifted state
  Server data → TanStack Query
  Form input state → local useState

QUERY KEY FACTORIES
  Centralizing query keys prevents typos and makes invalidation reliable.

  // queryKeys.js
  export const noteKeys = {
    all:    () => ['notes'],
    list:   (params) => ['notes', 'list', params],
    detail: (id)     => ['notes', 'detail', id],
  };

  // Usage:
  useQuery({ queryKey: noteKeys.list({ search }) });
  queryClient.invalidateQueries({ queryKey: noteKeys.all() });

CUSTOM QUERY HOOKS
  Wrap useQuery/useMutation in custom hooks to encapsulate the query key and query function.

  // hooks/useNotes.js
  export function useNotes(params = {}) {
    return useQuery({
      queryKey: noteKeys.list(params),
      queryFn: () => fetchNotes(params),
    });
  }

  export function useCreateNote() {
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: createNote,
      onSuccess: () => queryClient.invalidateQueries({ queryKey: noteKeys.all() }),
    });
  }

  // Component — clean and simple
  function NoteList({ search }) {
    const { data: notes } = useNotes({ search });
    const createNote = useCreateNote();
  }

AVOIDING THE STALE CLOSURE PROBLEM
  When using useEffect or useCallback with Zustand, get current values from the store inside the callback, not from a closed-over variable:

  // BAD — token might be stale
  const token = useAuthStore(state => state.token);
  const fetchNote = useCallback(async (id) => {
    // token is captured at the time useCallback was created
    await fetch('/api/notes/' + id, { headers: { Authorization: 'Bearer ' + token } });
  }, []);

  // GOOD — always gets current token
  const fetchNote = useCallback(async (id) => {
    const token = useAuthStore.getState().token;
    await fetch('/api/notes/' + id, { headers: { Authorization: 'Bearer ' + token } });
  }, []);`,
      quiz: [
        {
          question: 'You have a form in NoteEditor with title and body fields. Should you put these in Zustand?',
          options: [
            'Yes — all state should be in a single global store for consistency',
            'No — form field state is local to NoteEditor and changes rapidly; keep it in useState within the component and avoid unnecessary global store complexity',
            'Yes, but only if the form is complex (more than 5 fields)',
            'Only if you need to persist the draft across page reloads',
          ],
          answer: 1,
        },
        {
          question: 'What is a query key factory and why is it useful?',
          options: [
            'A function that generates random cache keys to prevent staleness',
            'A set of functions that return consistent, structured query keys — prevents typos, makes refactoring easier, and ensures invalidateQueries patterns work correctly',
            'A Zustand middleware that tracks all query keys used in the application',
            'A build tool that pre-fetches data for all registered query keys at startup',
          ],
          answer: 1,
        },
        {
          question: 'You wrap useQuery in a custom hook useNotes(). What is the main benefit?',
          options: [
            'Custom hooks cache data between component unmounts',
            'Components call useNotes() without knowing the query key, query function, or TanStack Query API — the query details are encapsulated in one place, so changes only require updating the hook',
            'Custom hooks bypass the QueryClientProvider requirement',
            'useNotes() automatically batches multiple calls into a single API request',
          ],
          answer: 1,
        },
        {
          question: 'You call useAuthStore.getState().token inside a useCallback instead of using the hook. What problem does this solve?',
          options: [
            'getState() is faster than the hook because it bypasses React\'s scheduler',
            'It avoids the stale closure problem — getState() reads the current value at call time, while a hook-derived variable is captured at the time useCallback was created and may be stale when the callback is later invoked',
            'It prevents the component from re-rendering when the token changes',
            'It is required because Zustand hooks cannot be used inside useCallback',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 7,
        projectStepLabel: 'Build custom query hooks and a key factory',
        prompt: 'Create queryKeys.js with a noteKeys factory (all, list(params), detail(id)). Create hooks/useNotes.js with useNotes(params), useNote(id), useCreateNote(), useUpdateNote(), and useDeleteNote(). Each hook wraps the corresponding TanStack Query call and uses noteKeys. Refactor NoteList and NoteEditor to use the custom hooks instead of calling useQuery/useMutation directly.',
        starterCode: `// queryKeys.js
export const noteKeys = {
  all:    () => [],       // fill in
  list:   (params) => [], // fill in
  detail: (id) => [],     // fill in
};

// hooks/useNotes.js
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { noteKeys } from '../queryKeys';
import { fetchNotes, fetchNote, createNote, updateNote, deleteNote } from '../api/notes';

export function useNotes(params = {}) {
  // return useQuery with noteKeys.list(params)
}

export function useNote(id) {
  // return useQuery with noteKeys.detail(id), disabled if !id
}

export function useCreateNote() {
  // return useMutation that invalidates noteKeys.all() on success
}

export function useDeleteNote() {
  // return useMutation that invalidates noteKeys.all() on success
}`,
        solution: `// queryKeys.js
export const noteKeys = {
  all:    () => ['notes'],
  list:   (params) => ['notes', 'list', params],
  detail: (id)     => ['notes', 'detail', id],
};

// hooks/useNotes.js
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { noteKeys } from '../queryKeys';
import { fetchNotes, fetchNote, createNote, updateNote, deleteNote } from '../api/notes';

export const useNotes = (params = {}) => useQuery({
  queryKey: noteKeys.list(params),
  queryFn: () => fetchNotes(params),
});

export const useNote = (id) => useQuery({
  queryKey: noteKeys.detail(id),
  queryFn: () => fetchNote(id),
  enabled: !!id,
});

export const useCreateNote = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createNote,
    onSuccess: () => qc.invalidateQueries({ queryKey: noteKeys.all() }),
  });
};

export const useDeleteNote = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteNote,
    onSuccess: () => qc.invalidateQueries({ queryKey: noteKeys.all() }),
  });
};`,
      },
    },
    {
      id: 'state-management-8',
      title: 'Lesson 8: Putting It All Together',
      content: `A complete React application combines all the state management layers. This lesson shows how they fit together in the Notes App and covers debugging, accessibility, and patterns for scaling.

FULL STATE ARCHITECTURE
  Auth layer (Zustand + persist):
    login(), logout(), user, token
    Rehydrates from localStorage on app start

  Navigation layer (URL + router):
    Selected note ID lives in the URL: /notes/abc123
    Browser back/forward works for free
    Deep links work: share the URL, land on the note

  Server state (TanStack Query):
    useNotes({ search }) → cached, background-refreshed list
    useNote(id) → single note, prefetched on hover
    useCreateNote, useUpdateNote, useDeleteNote → mutations with optimistic updates

  UI state (local useState):
    Form field values in NoteEditor
    Search input value in NoteList
    Modal open/closed in Header

PREFETCHING
  On hover over a note in the sidebar, prefetch its detail:

  const queryClient = useQueryClient();
  const handleHover = (noteId) => {
    queryClient.prefetchQuery({
      queryKey: noteKeys.detail(noteId),
      queryFn: () => fetchNote(noteId),
    });
  };

  <NoteCard onMouseEnter={() => handleHover(note._id)} ... />

ACCESSIBILITY WITH STATE
  When state changes, screen readers need to know:
  - After mutation: announce success/failure
  - After navigation: move focus to new view heading
  - Loading state: use aria-live="polite" with a loading message
  - Error state: use role="alert" (assertive) for errors

  const { mutate } = useCreateNote();
  const handleSave = async (data) => {
    mutate(data, {
      onSuccess: () => announce('Note saved'),
      onError: (e) => announce('Failed to save: ' + e.message),
    });
  };

REACT QUERY DEVTOOLS
  npm install @tanstack/react-query-devtools

  import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

  root.render(
    <QueryClientProvider client={queryClient}>
      <App />
      {process.env.NODE_ENV === 'development' && <ReactQueryDevtools />}
    </QueryClientProvider>
  );

  The DevTools panel (bottom of screen) shows:
  - All active query keys
  - Cache status (fresh, stale, fetching)
  - Query data
  - Ability to invalidate or refetch manually

SCALING PATTERNS
  Feature-first folder structure:
    src/features/notes/ — NoteList, NoteEditor, hooks, api, types
    src/features/auth/  — AuthProvider, login form, hooks

  Avoid a single global store for all app state.
  Use Zustand for cross-feature client state; local state for single-feature state.`,
      quiz: [
        {
          question: 'You want clicking a note in the sidebar to feel instant. What TanStack Query feature enables this?',
          options: [
            'Setting staleTime to Infinity so notes never go stale',
            'Prefetching the note detail on hover — when the user clicks, the data is already in the cache and renders immediately without a loading state',
            'Using suspense mode so React pauses rendering until the data arrives',
            'Storing the note in Zustand after the first fetch so subsequent views are instant',
          ],
          answer: 1,
        },
        {
          question: 'What is the most important accessibility action after a successful note save mutation?',
          options: [
            'Redirect the user to the notes list immediately',
            'Call announce() (or update an aria-live region) to tell screen reader users that the save succeeded — without this, keyboard-only and screen reader users do not know the action completed',
            'Disable the Save button for 2 seconds to prevent double-submissions',
            'Focus the first field in the form so the user can start writing a new note',
          ],
          answer: 1,
        },
        {
          question: 'What does the React Query DevTools panel show that helps with debugging?',
          options: [
            'The diff between consecutive renders for each component',
            'All active query keys, their cache status (fresh/stale/fetching), the cached data, and manual invalidation/refetch controls',
            'The bundle size contribution of each query in the app',
            'TypeScript errors from query function return types',
          ],
          answer: 1,
        },
        {
          question: 'You put the form field state (title, body) in a Zustand store to avoid prop drilling. What problem does this create?',
          options: [
            'Zustand cannot hold string values',
            'Form field state changes on every keystroke — storing it globally causes every component that subscribes to that slice to re-render on every keystroke; local useState scopes the re-renders to just the form',
            'Zustand stores cannot be reset, so clearing the form becomes impossible',
            'The form fields become read-only because Zustand state is immutable',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 8,
        projectStepLabel: 'Complete the Notes App state architecture',
        prompt: 'Assemble the full Notes App state: (1) AuthProvider with Zustand + persist; (2) QueryClientProvider wrapping the app; (3) NoteList using useNotes({ search }) with optimistic delete; (4) NoteEditor using useCreateNote and useUpdateNote with optimistic updates; (5) add announce() calls for all mutation outcomes; (6) add prefetchQuery on NoteCard hover; (7) install ReactQueryDevtools and confirm the cache state matches expectations after creating and deleting a note.',
        starterCode: `// App.jsx — assemble the full architecture
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

const queryClient = new QueryClient({ /* ... */ });

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      {/* Layout, routing, NoteList, NoteEditor */}
      {process.env.NODE_ENV === 'development' && <ReactQueryDevtools />}
    </QueryClientProvider>
  );
}

// In NoteCard — prefetch on hover:
function NoteCard({ note, onSelect }) {
  const queryClient = useQueryClient();

  const handleMouseEnter = () => {
    // prefetch note detail
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      // keyboard handlers
    >
      ...
    </div>
  );
}`,
        solution: `// App.jsx
const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1 } },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppLayout />
      {process.env.NODE_ENV === 'development' && <ReactQueryDevtools />}
    </QueryClientProvider>
  );
}

// NoteCard with prefetch on hover
function NoteCard({ note, onSelect }) {
  const queryClient = useQueryClient();

  const handleMouseEnter = () => {
    queryClient.prefetchQuery({
      queryKey: noteKeys.detail(note._id),
      queryFn: () => fetchNote(note._id),
    });
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      tabIndex={0}
      role="button"
      onClick={() => onSelect(note._id)}
      onKeyDown={e => e.key === 'Enter' && onSelect(note._id)}
    >
      <h3>{note.title}</h3>
    </div>
  );
}`,
      },
    },
  ],
};

window.stateManagementModule = stateManagementModule;
