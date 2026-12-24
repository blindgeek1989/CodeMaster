'use strict';

const vueModule = {
  id: 'vue',
  title: 'Vue.js',
  description: 'Vue.js is a progressive JavaScript framework for building user interfaces. Unlike React, Vue can be adopted incrementally — from a script tag on a single page to a full single-page application. It features a clean template syntax, built-in reactivity, and an approachable learning curve.',
  objectives: [
    'Understand what Vue.js is and how it compares to React and Angular',
    'Use Vue template syntax, directives, and interpolation',
    'Build reusable components with props and emitted events',
    'Handle user events and implement two-way data binding with v-model',
    'Use computed properties and watchers for reactive derived state',
    'Set up client-side routing with Vue Router',
  ],
  goals: [
    'Mount a Vue app to a DOM element using createApp and mount',
    'Display reactive data using text interpolation and v-bind',
    'Conditionally render elements using v-if and v-show',
    'Render a list of items using v-for with a key attribute',
    'Pass data from a parent to a child component using props',
    'Emit a custom event from a child to a parent component',
    'Create a computed property that derives a value from reactive state',
    'Configure Vue Router with at least two routes including a route parameter',
  ],
  lessons: [
    {
      id: 'vue-1',
      title: 'Lesson 1: What Is Vue?',
      content: `Vue.js is a progressive JavaScript framework for building user interfaces. "Progressive" means you can use as little or as much as you need: add a small Vue script to an existing HTML page, or build a complete single-page application (SPA) with routing, state management, and build tooling.

PHILOSOPHY
  Vue occupies the middle ground between React (a minimal library) and Angular (a full opinionated framework). It is designed to be:
  — Approachable: familiar HTML templates, easy to learn
  — Performant: reactive virtual DOM, fine-grained updates
  — Versatile: scales from embedded widgets to full SPAs

OPTIONS API VS. COMPOSITION API
  Vue 3 supports two styles of writing component logic.

  Options API (classic, Vue 2 style)
    export default {
      data() { return { count: 0 }; },
      methods: { increment() { this.count++; } },
    }

  Composition API (Vue 3 recommended)
    import { ref } from 'vue';
    const count = ref(0);
    function increment() { count.value++; }

  The Composition API is more flexible and better for large components. This module uses the Composition API.

SINGLE-FILE COMPONENTS (.VUE)
  Vue components are typically written as .vue files with three sections:

    <template>
      <h1>{{ message }}</h1>
    </template>

    <script setup>
    import { ref } from 'vue';
    const message = ref('Hello, Vue!');
    </script>

    <style scoped>
    h1 { color: indigo; }
    </style>

  <script setup> is a shorthand for Composition API — variables and imports are automatically available in the template.

GETTING STARTED
  Option 1 — CDN (no build step, good for experimenting):
    <script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>

  Option 2 — Vite (recommended for real projects):
    npm create vue@latest my-app
    cd my-app && npm install && npm run dev

MOUNTING AN APP

  import { createApp } from 'vue';
  import App from './App.vue';

  createApp(App).mount('#app');

  This attaches the App component to the <div id="app"> in index.html.

VUE DEVTOOLS
  Install the Vue Devtools browser extension (Chrome or Firefox) to inspect component trees, reactive state, and emitted events in development.`,
      quiz: [
        {
          question: 'What does "progressive" mean in the context of Vue.js?',
          options: [
            'Vue only works in modern browsers',
            'Vue can be adopted gradually — from a single script tag to a full SPA',
            'Vue requires a full build toolchain to use',
            'Vue automatically upgrades your code over time',
          ],
          answer: 1,
        },
        {
          question: 'Which Vue 3 API style is recommended for new projects?',
          options: ['Options API', 'Composition API', 'Class API', 'Hooks API'],
          answer: 1,
        },
        {
          question: 'What does createApp(App).mount(\'#app\') do?',
          options: [
            'Creates a new HTML file with the id "app"',
            'Installs the Vue DevTools extension',
            'Attaches the Vue application to the DOM element with id="app"',
            'Compiles the App component into a standalone script',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a minimal Vue 3 Composition API component using <script setup> that declares a reactive message variable with the value "Hello, Vue!" and displays it in an <h1> tag.',
        starterCode: `<template>
  <!-- Display the message in an h1 tag using text interpolation -->
  <h1></h1>
</template>

<script setup>
import { ref } from 'vue';

// Declare a reactive message with value "Hello, Vue!"
const message = ref(   );
</script>`,
        solution: `<template>
  <!-- Display the message in an h1 tag using text interpolation -->
  <h1>{{ message }}</h1>
</template>

<script setup>
import { ref } from 'vue';

// Declare a reactive message with value "Hello, Vue!"
const message = ref('Hello, Vue!');
</script>`,
      },
    },
    {
      id: 'vue-2',
      title: 'Lesson 2: Template Syntax and Reactivity',
      content: `Vue templates are HTML with extra syntax for binding data, handling events, and conditionally rendering elements. Vue compiles templates into efficient JavaScript at build time.

TEXT INTERPOLATION
  Use double curly braces to insert reactive values into text:

    <p>{{ count }}</p>
    <p>{{ message.toUpperCase() }}</p>

  Any JavaScript expression works inside {{ }}. Statements (if, for) do not.

ATTRIBUTE BINDING WITH V-BIND
  Use v-bind to bind a reactive value to an HTML attribute:

    <img v-bind:src="imageUrl" v-bind:alt="imageAlt" />
    <!-- Shorthand: -->
    <img :src="imageUrl" :alt="imageAlt" />

    <button :disabled="isLoading">Submit</button>
    <div :class="{ active: isActive, error: hasError }"></div>
    <p :style="{ color: textColor, fontSize: '16px' }"></p>

CONDITIONAL RENDERING

  v-if / v-else-if / v-else — adds or removes the element from the DOM:
    <p v-if="count > 10">Over 10!</p>
    <p v-else-if="count > 5">Over 5!</p>
    <p v-else>5 or under.</p>

  v-show — toggles CSS display property; element stays in the DOM:
    <p v-show="isVisible">I may be hidden.</p>

  Use v-if when elements are rarely shown; v-show when toggling frequently.

LIST RENDERING WITH V-FOR

    <ul>
      <li v-for="item in items" :key="item.id">
        {{ item.name }}
      </li>
    </ul>

  :key is required for Vue to track items efficiently. Use a unique id, not the array index.

REACTIVE DATA WITH REF AND REACTIVE

  import { ref, reactive } from 'vue';

  const count = ref(0);           // primitive value — access with count.value
  const user  = reactive({ name: 'Alice', age: 30 }); // object — access directly

  In the template, Vue unwraps ref automatically: use {{ count }} not {{ count.value }}.

COMPUTED PROPERTIES

  import { computed } from 'vue';

  const doubled = computed(() => count.value * 2);

  Computed properties are cached: they only re-run when their reactive dependencies change. Use them instead of methods when the result should be cached.

FULL COUNTER EXAMPLE

  <template>
    <p>Count: {{ count }}</p>
    <p>Doubled: {{ doubled }}</p>
    <button @click="count++">Increment</button>
  </template>

  <script setup>
  import { ref, computed } from 'vue';
  const count   = ref(0);
  const doubled = computed(() => count.value * 2);
  </script>`,
      quiz: [
        {
          question: 'What is the shorthand for v-bind:class?',
          options: ['#class', '@class', ':class', '.class'],
          answer: 2,
        },
        {
          question: 'What is the difference between v-if and v-show?',
          options: [
            'v-if is for lists, v-show is for single elements',
            'v-if removes the element from the DOM; v-show toggles CSS display',
            'v-show uses JavaScript conditions; v-if uses CSS',
            'They are identical; v-show is just an alias for v-if',
          ],
          answer: 1,
        },
        {
          question: 'Why is :key required when using v-for?',
          options: [
            'It sets the CSS class of each list item',
            'It is required for the HTML to be valid',
            'It lets Vue uniquely identify each item for efficient DOM updates',
            'It automatically sorts the list by the key value',
          ],
          answer: 2,
        },
        {
          question: 'Inside a <script setup>, you have const count = ref(0). How do you read its value in JavaScript?',
          options: ['count', 'count.get()', 'count.value', 'ref(count)'],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a Vue component with a reactive counter using ref(). The template should display the count in a <p> tag and have a <button> that increments it using @click.',
        starterCode: `<template>
  <!-- Display the count value -->
  <p>Count: {{  }}</p>
  <!-- Button that increments the count on click -->
  <button @click="     ">Increment</button>
</template>

<script setup>
import { ref } from 'vue';

// Declare a reactive count starting at 0
const count = ref(  );
</script>`,
        solution: `<template>
  <!-- Display the count value -->
  <p>Count: {{ count }}</p>
  <!-- Button that increments the count on click -->
  <button @click="count++">Increment</button>
</template>

<script setup>
import { ref } from 'vue';

// Declare a reactive count starting at 0
const count = ref(0);
</script>`,
      },
    },
    {
      id: 'vue-3',
      title: 'Lesson 3: Components and Props',
      content: `Vue applications are built from components: self-contained, reusable pieces of UI that manage their own template, logic, and styles. Components communicate through props (parent → child) and emitted events (child → parent).

SINGLE-FILE COMPONENT STRUCTURE

  <template>
    <!-- One root element in Vue 2; multiple root elements allowed in Vue 3 -->
    <div class="card">
      <h2>{{ title }}</h2>
      <slot />
    </div>
  </template>

  <script setup>
  import { defineProps } from 'vue';

  const props = defineProps({
    title: String,
  });
  </script>

  <style scoped>
  .card { border: 1px solid #ccc; padding: 1rem; }
  </style>

  scoped — styles only apply to this component's elements.

DEFINING AND USING PROPS

  Parent component (passing data down):
    <UserCard :name="'Alice'" :age="30" />

  Child component (receiving data):
    const props = defineProps({
      name: { type: String, required: true },
      age:  { type: Number, default: 0 },
    });

  Then use in the template: {{ props.name }} or simply {{ name }}.

  Supported prop types: String, Number, Boolean, Array, Object, Function.

EMITTING EVENTS (CHILD → PARENT)

  Child:
    const emit = defineEmits(['delete', 'update']);
    function handleDelete() {
      emit('delete', item.id);  // name, payload
    }

  Parent:
    <UserCard @delete="handleDelete" />
    function handleDelete(id) { /* ... */ }

COMPONENT REGISTRATION

  Local (recommended):
    <script setup>
    import UserCard from './UserCard.vue';
    // No registration needed in <script setup>; importing is enough.
    </script>

  Global (via createApp):
    app.component('UserCard', UserCard);

SLOTS — CONTENT PROJECTION

  Slots let the parent inject HTML content into a child component:

  Child (Card.vue):
    <div class="card">
      <slot />               <!-- default slot -->
    </div>

  Parent:
    <Card>
      <p>This content goes inside the card.</p>
    </Card>

  Named slots:
    <slot name="header" />     <!-- in child -->
    <template #header>...</template>   <!-- in parent -->`,
      quiz: [
        {
          question: 'How does data flow in Vue components?',
          options: [
            'Props flow upward; events flow downward',
            'Props flow downward (parent to child); events flow upward (child to parent)',
            'Both props and events flow in both directions',
            'Data is always shared through a global store',
          ],
          answer: 1,
        },
        {
          question: 'What does the "scoped" attribute on a <style> block do?',
          options: [
            'Makes the styles available globally to all components',
            'Disables CSS for that component during server-side rendering',
            'Restricts the styles to only apply to elements in that component',
            'Applies the styles only inside slot content',
          ],
          answer: 2,
        },
        {
          question: 'You have const emit = defineEmits([\'close\']). How do you emit the close event?',
          options: ["this.$emit('close')", "emit('close')", "defineEmits.close()", "$emit.close()"],
          answer: 1,
        },
        {
          question: 'In Vue 3 with <script setup>, how do you use a child component in a template?',
          options: [
            'Register it with app.component() first',
            'Import it in the script block; no explicit registration needed',
            'Add it to the components: {} option',
            'Declare it as a global variable',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a Vue component called GreetUser that accepts a "name" prop (String, required) and renders a paragraph saying "Hello, [name]!" using that prop.',
        starterCode: `<template>
  <!-- Render: Hello, [name]! -->
  <p>Hello, {{ }}!</p>
</template>

<script setup>
// Define a "name" prop of type String that is required

</script>`,
        solution: `<template>
  <!-- Render: Hello, [name]! -->
  <p>Hello, {{ name }}!</p>
</template>

<script setup>
// Define a "name" prop of type String that is required
const props = defineProps({
  name: { type: String, required: true },
});
</script>`,
      },
    },
    {
      id: 'vue-4',
      title: 'Lesson 4: Event Handling and v-model',
      content: `Vue provides a clean syntax for listening to DOM events and implementing two-way data binding between form inputs and reactive state.

EVENT HANDLING WITH V-ON

  v-on:click="handler" listens for a DOM event.
  Shorthand: @click="handler"

  Inline handler (simple expressions):
    <button @click="count++">+</button>
    <button @click="count = 0">Reset</button>

  Method handler (for anything more than one expression):
    <button @click="handleClick">Click me</button>

    function handleClick(event) {
      console.log(event.target);
    }

EVENT MODIFIERS
  Vue adds useful modifiers that replace boilerplate:

    @click.prevent   — calls event.preventDefault()
    @click.stop      — calls event.stopPropagation()
    @click.once      — fires only the first time
    @submit.prevent  — prevents form submission (use on <form>)

  Key modifiers for keyboard events:
    @keyup.enter     — fires when Enter is pressed
    @keydown.esc     — fires when Escape is pressed
    @keyup.ctrl.s    — fires on Ctrl+S

TWO-WAY BINDING WITH V-MODEL

  v-model creates a two-way binding: the input updates the data, and the data updates the input.

  Text input:
    <input v-model="username" type="text" />
    <p>You typed: {{ username }}</p>

  Checkbox:
    <input v-model="agreed" type="checkbox" />

  Select:
    <select v-model="selectedCity">
      <option value="london">London</option>
      <option value="paris">Paris</option>
    </select>

CUSTOM V-MODEL IN COMPONENTS
  To use v-model on a component, the component must accept modelValue as a prop and emit update:modelValue:

  Child (TextInput.vue):
    const props = defineProps(['modelValue']);
    const emit  = defineEmits(['update:modelValue']);

    <input
      :value="props.modelValue"
      @input="emit('update:modelValue', $event.target.value)"
    />

  Parent:
    <TextInput v-model="searchQuery" />
    — This is equivalent to:
    <TextInput :modelValue="searchQuery" @update:modelValue="searchQuery = $event" />

ACCESSING THE NATIVE EVENT OBJECT
  When using an inline handler, $event gives you access to the native event:
    <input @input="searchQuery = $event.target.value" />`,
      quiz: [
        {
          question: 'What is the shorthand for v-on:submit.prevent?',
          options: ['!submit', '#submit.prevent', '@submit.prevent', ':submit.prevent'],
          answer: 2,
        },
        {
          question: 'What does v-model do?',
          options: [
            'Creates a one-way binding from the data to the input',
            'Creates a two-way binding between the input and reactive data',
            'Prevents the input from accepting user input',
            'Binds CSS classes to form elements',
          ],
          answer: 1,
        },
        {
          question: 'For a component to support v-model, what prop must it accept?',
          options: ['v-model', 'value', 'modelValue', 'inputValue'],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a Vue template with a text input bound to a reactive "query" variable using v-model, and a paragraph below it that displays the current value of query.',
        starterCode: `<template>
  <!-- Text input with two-way binding to query -->
  <input  ="query" type="text" placeholder="Type something..." />
  <!-- Display the current value of query -->
  <p>You typed: {{  }}</p>
</template>

<script setup>
import { ref } from 'vue';
const query = ref('');
</script>`,
        solution: `<template>
  <!-- Text input with two-way binding to query -->
  <input v-model="query" type="text" placeholder="Type something..." />
  <!-- Display the current value of query -->
  <p>You typed: {{ query }}</p>
</template>

<script setup>
import { ref } from 'vue';
const query = ref('');
</script>`,
      },
    },
    {
      id: 'vue-5',
      title: 'Lesson 5: Computed Properties and Watchers',
      content: `Computed properties and watchers let you derive values from reactive state and run side effects when state changes.

COMPUTED PROPERTIES

A computed property is a reactive value derived from other reactive values. Vue caches the result and only re-evaluates when a dependency changes.

  import { ref, computed } from 'vue';

  const firstName = ref('Alice');
  const lastName  = ref('Smith');

  const fullName = computed(() => `${firstName.value} ${lastName.value}`);

  console.log(fullName.value);  // "Alice Smith"

COMPUTED VS. METHODS

  <p>{{ expensiveCalc() }}</p>    — runs every render
  <p>{{ cachedResult }}</p>       — runs only when dependencies change

  Use computed properties for derived values that should be cached.
  Use methods when you need to pass arguments or trigger a side effect.

COMPUTED SETTERS (WRITABLE COMPUTED)

  const fullName = computed({
    get() { return `${first.value} ${last.value}`; },
    set(value) {
      [first.value, last.value] = value.split(' ');
    },
  });

  fullName.value = 'Bob Jones';  // triggers the setter

WATCH — SIDE EFFECTS ON CHANGE

  Use watch when you need to run an async or expensive side effect in response to a data change.

  import { watch } from 'vue';

  watch(count, (newValue, oldValue) => {
    console.log(`count changed from ${oldValue} to ${newValue}`);
    // e.g. save to localStorage, fetch data, log to server
  });

  Watching an object deeply:
    watch(user, (newUser) => { ... }, { deep: true });

  Immediate execution (runs once immediately on mount):
    watch(query, fetchResults, { immediate: true });

WATCHEFFECT — AUTOMATIC DEPENDENCY TRACKING

  import { watchEffect } from 'vue';

  watchEffect(() => {
    document.title = `${count.value} items`;
  });

  watchEffect runs immediately and re-runs whenever any reactive value it reads changes. You do not need to specify the dependencies.

STOPPING A WATCHER

  const stop = watchEffect(() => { ... });
  stop();  // stop watching

TOREF AND UNREF

  import { toRef, unref } from 'vue';

  const nameRef = toRef(props, 'name');   // create a ref from a reactive object property
  const value   = unref(maybeRef);        // safely get .value whether it is a ref or not`,
      quiz: [
        {
          question: 'Why should you use computed() instead of a method for a derived value?',
          options: [
            'Computed properties can accept arguments; methods cannot',
            'Computed properties are cached and only recalculate when dependencies change',
            'Methods are not reactive; computed properties are',
            'Computed properties run asynchronously; methods run synchronously',
          ],
          answer: 1,
        },
        {
          question: 'Which watcher automatically tracks reactive dependencies without you listing them?',
          options: ['watch()', 'watchEffect()', 'computed()', 'reactive()'],
          answer: 1,
        },
        {
          question: 'You want to fetch data from an API every time a "query" ref changes. Which is the right tool?',
          options: [
            'computed() — derive the API URL from the query',
            'watch(query, fetchData) — run a side effect when query changes',
            'ref(query) — make the query more reactive',
            'v-model — two-way bind the query to the fetch result',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a Vue component with two ref values: "firstName" and "lastName", each initialized to empty strings. Add a computed property "fullName" that concatenates them with a space. Display all three in the template.',
        starterCode: `<template>
  <input v-model="firstName" placeholder="First name" />
  <input v-model="lastName"  placeholder="Last name" />
  <p>Full name: {{  }}</p>
</template>

<script setup>
import { ref, computed } from 'vue';

const firstName = ref('');
const lastName  = ref('');

// Computed property: firstName + " " + lastName
const fullName = computed(() =>   );
</script>`,
        solution: `<template>
  <input v-model="firstName" placeholder="First name" />
  <input v-model="lastName"  placeholder="Last name" />
  <p>Full name: {{ fullName }}</p>
</template>

<script setup>
import { ref, computed } from 'vue';

const firstName = ref('');
const lastName  = ref('');

// Computed property: firstName + " " + lastName
const fullName = computed(() => \`\${firstName.value} \${lastName.value}\`);
</script>`,
      },
    },
    {
      id: 'vue-6',
      title: 'Lesson 6: Vue Router',
      content: `Vue Router is the official routing library for Vue.js. It maps URL paths to components, enabling single-page applications where navigating between views does not trigger a full page reload.

INSTALLATION

  npm install vue-router

SETTING UP A ROUTER

  // router/index.js
  import { createRouter, createWebHistory } from 'vue-router';
  import HomeView  from '../views/HomeView.vue';
  import AboutView from '../views/AboutView.vue';

  const routes = [
    { path: '/',      component: HomeView },
    { path: '/about', component: AboutView },
  ];

  const router = createRouter({
    history: createWebHistory(),   // uses the HTML5 History API (clean URLs)
    routes,
  });

  export default router;

  // main.js
  import { createApp } from 'vue';
  import App    from './App.vue';
  import router from './router';

  createApp(App).use(router).mount('#app');

ROUTER-LINK AND ROUTER-VIEW

  <RouterLink> renders an <a> tag and prevents a full page reload:
    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/about">About</RouterLink>
    </nav>

  <RouterView> is the placeholder where the matched component is rendered:
    <main>
      <RouterView />
    </main>

ROUTE PARAMETERS

  Declare:   { path: '/users/:id', component: UserView }
  Link:      <RouterLink :to="\`/users/\${user.id}\`">...</RouterLink>
  Read:
    import { useRoute } from 'vue-router';
    const route = useRoute();
    console.log(route.params.id);   // "42"
    console.log(route.query.tab);   // e.g. "profile" from /users/42?tab=profile

PROGRAMMATIC NAVIGATION

  import { useRouter } from 'vue-router';
  const router = useRouter();

  router.push('/about');               // navigate to /about
  router.push({ path: '/users/42' });  // by path
  router.push({ name: 'user', params: { id: 42 } }); // by named route
  router.back();                       // go back
  router.replace('/login');            // navigate without adding to history

NAVIGATION GUARDS

  // Global before guard — runs before every navigation
  router.beforeEach((to, from) => {
    const isAuthenticated = !!localStorage.getItem('token');
    if (to.meta.requiresAuth && !isAuthenticated) {
      return '/login';   // redirect
    }
  });

  Route-level guard:
    { path: '/dashboard', component: Dashboard, meta: { requiresAuth: true } }

LAZY LOADING ROUTES

  Splitting routes into separate chunks reduces the initial bundle size:

  const routes = [
    { path: '/',      component: () => import('./views/HomeView.vue') },
    { path: '/about', component: () => import('./views/AboutView.vue') },
  ];`,
      quiz: [
        {
          question: 'What is the purpose of <RouterView> in a Vue application?',
          options: [
            'It creates navigation links for each defined route',
            'It is the placeholder where the component matching the current route is rendered',
            'It prevents unauthorized users from seeing protected routes',
            'It pre-fetches all route components on page load',
          ],
          answer: 1,
        },
        {
          question: 'You have the route { path: \'/users/:id\' }. How do you read the id in the matched component?',
          options: [
            "const id = useRoute().params.id",
            "const id = this.$route.id",
            "const id = useRouter().params.id",
            "const id = route.id",
          ],
          answer: 0,
        },
        {
          question: 'What is the benefit of lazy loading routes with dynamic import()?',
          options: [
            'It makes route navigation faster by preloading all routes',
            'It splits each route into a separate chunk, reducing the initial bundle size',
            'It prevents the router from registering unused routes',
            'It enables real-time route updates without a page reload',
          ],
          answer: 1,
        },
        {
          question: 'What does router.replace(\'/login\') do differently from router.push(\'/login\')?',
          options: [
            'replace() navigates immediately; push() waits for the current route to unload',
            'replace() does not add the new route to the browser history; push() does',
            'replace() refreshes the entire page; push() does a client-side navigation',
            'They are identical; replace() is just an alias for push()',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a Vue Router configuration that defines two routes: "/" mapped to HomeView and "/about" mapped to AboutView. Use createRouter and createWebHistory.',
        starterCode: `import { createRouter, createWebHistory } from 'vue-router';
import HomeView  from '../views/HomeView.vue';
import AboutView from '../views/AboutView.vue';

const routes = [
  // Route 1: "/" → HomeView
  {        },
  // Route 2: "/about" → AboutView
  {        },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;`,
        solution: `import { createRouter, createWebHistory } from 'vue-router';
import HomeView  from '../views/HomeView.vue';
import AboutView from '../views/AboutView.vue';

const routes = [
  // Route 1: "/" → HomeView
  { path: '/', component: HomeView },
  // Route 2: "/about" → AboutView
  { path: '/about', component: AboutView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;`,
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = vueModule;
if (typeof window !== 'undefined') window.vueModule = vueModule;
