'use strict';

const svelteModule = {
  id: 'svelte',
  title: 'Svelte',
  description: 'Svelte is a component-based JavaScript framework that compiles your code to tiny, vanilla JavaScript at build time — no virtual DOM, no runtime overhead. It is the fastest-growing frontend framework with the simplest syntax of any major framework.',
  objectives: [
    'Understand how Svelte compiles components instead of running a virtual DOM at runtime',
    'Write reactive variables and render dynamic templates using Svelte syntax',
    'Build reusable components with props and component events',
    'Handle user events and bind form inputs with two-way data binding',
    'Share state across components using Svelte stores',
    'Add transitions and animations to elements using the svelte/transition and svelte/motion packages',
    'Set up a Svelte project with Vite and understand the single-file component structure',
  ],
  goals: [
    'Create a counter component where a button increments a displayed number',
    'Render a list of items reactively using the each block',
    'Pass data into a child component using export let and handle its events',
    'Bind an input field value so the UI updates as the user types',
    'Create a writable store and read it in a component with the $ shorthand',
    'Add a fade transition to an element that is conditionally shown or hidden',
    'Build a simple to-do app with add, complete, and delete functionality',
    'Use derived() to compute a value from a store automatically',
  ],
  lessons: [
    {
      id: 'svelte-1',
      title: 'Lesson 1: What Is Svelte?',
      content: `Svelte is a frontend framework with a key difference: it is a compiler, not a runtime library. React and Vue ship a framework bundle to the browser that powers the app at runtime. Svelte shifts that work to build time — it compiles your components into efficient, plain JavaScript that manipulates the DOM directly. The browser receives no Svelte framework code at all.

WHAT THIS MEANS FOR YOU
  Smaller bundle sizes — no framework runtime to download
  Faster initial load — less JavaScript for the browser to parse
  Simpler mental model — reactivity is built into the language, not managed through APIs
  No virtual DOM — changes go directly to the real DOM, which is faster for many use cases

SINGLE-FILE COMPONENTS
Svelte components are .svelte files. Each file is a self-contained unit with three optional sections:

  <script>
    // JavaScript logic
    let name = 'world';
  </script>

  <h1>Hello {name}!</h1>

  <style>
    h1 { color: indigo; }
  </style>

The script block holds your logic, the middle section is your HTML template, and the style block holds scoped CSS. Styles in a Svelte component only apply to that component — they do not leak out.

SETTING UP A PROJECT
The fastest way to start is with the official scaffolding tool:

  npm create svelte@latest my-app
  cd my-app
  npm install
  npm run dev

This creates a SvelteKit project (the full-stack Svelte framework built on Vite). For a minimal Svelte-only project without routing:

  npm create vite@latest my-app -- --template svelte
  cd my-app
  npm install
  npm run dev

SVELTE VS REACT VS VUE
  React    — library, JSX syntax, explicit state with useState(), virtual DOM, 40 KB runtime
  Vue      — framework, template syntax, Options or Composition API, virtual DOM, 22 KB runtime
  Svelte   — compiler, HTML-first syntax, variables are reactive by default, no runtime, ~2 KB output

Svelte has the gentlest learning curve because it looks most like plain HTML, CSS, and JavaScript.`,
      quiz: [
        {
          question: 'What makes Svelte fundamentally different from React and Vue?',
          options: [
            'It uses a faster virtual DOM algorithm',
            'It compiles components to plain JavaScript at build time instead of running a framework in the browser',
            'It is written in TypeScript and React is not',
            'It only works for small applications, not large ones',
          ],
          answer: 1,
        },
        {
          question: 'In a .svelte file, where do you write the component\'s JavaScript logic?',
          options: [
            'In a separate .js file imported with import',
            'Inside a <script> tag at the top of the file',
            'Inside a <logic> tag',
            'Inline in the HTML template using curly braces only',
          ],
          answer: 1,
        },
        {
          question: 'Which command creates a new minimal Svelte project using Vite?',
          options: [
            'npx svelte new my-app',
            'npm install svelte',
            'npm create vite@latest my-app -- --template svelte',
            'npm create svelte-app my-app',
          ],
          answer: 2,
        },
        {
          question: 'What happens to CSS written inside a Svelte component\'s <style> block?',
          options: [
            'It is added to the global stylesheet and affects all elements',
            'It is scoped to that component and does not affect other components',
            'It is ignored — Svelte only uses inline styles',
            'It must use CSS Modules syntax to work properly',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write the shell of a Svelte single-file component that displays "Hello, Svelte!" in an h1 element. Include a script block with a let message variable set to "Hello, Svelte!" and display it in the h1 using curly brace syntax. Include a style block that sets h1 color to indigo.',
        starterCode: `<script>
  // Declare a variable called message
</script>

<!-- Display message in an h1 -->

<style>
  /* Style the h1 */
</style>`,
        solution: `<script>
  let message = 'Hello, Svelte!';
</script>

<h1>{message}</h1>

<style>
  h1 { color: indigo; }
</style>`,
      },
    },
    {
      id: 'svelte-2',
      title: 'Lesson 2: Reactive Variables and Templates',
      content: `In Svelte, every let variable declared in the script block is reactive. When its value changes, the DOM updates automatically — no useState, no this.setState, no ref(). Just assignment.

REACTIVE VARIABLES
  <script>
    let count = 0;

    function increment() {
      count += 1;   // Svelte sees this assignment and re-renders
    }
  </script>

  <p>Count: {count}</p>
  <button on:click={increment}>Add one</button>

Curly braces {} in the template output any JavaScript expression — a variable, a function call, arithmetic, a ternary operator.

REACTIVE DECLARATIONS
When you want a variable to always reflect a computed value based on other variables, use the $: label:

  <script>
    let width = 10;
    let height = 5;
    $: area = width * height;    // recalculates whenever width or height changes
    $: console.log('area is', area);  // runs as a side effect
  </script>

  <p>Area: {area}</p>

$: makes any statement reactive. Svelte analyses the dependencies automatically.

CONDITIONAL RENDERING — if BLOCKS
  {#if loggedIn}
    <p>Welcome back!</p>
  {:else if pending}
    <p>Checking login…</p>
  {:else}
    <p>Please log in.</p>
  {/if}

LOOP RENDERING — each BLOCKS
  <script>
    let fruits = ['apple', 'banana', 'cherry'];
  </script>

  <ul>
    {#each fruits as fruit, index (fruit)}
      <li>{index + 1}. {fruit}</li>
    {/each}
  </ul>

The third argument (fruit) is a key — it helps Svelte identify which items changed when the array updates. Always provide a key for lists that change.

ASYNC RENDERING — await BLOCKS
  <script>
    async function getUser() {
      const res = await fetch('/api/user');
      return res.json();
    }
    let userPromise = getUser();
  </script>

  {#await userPromise}
    <p>Loading…</p>
  {:then user}
    <p>Hello, {user.name}!</p>
  {:catch error}
    <p>Error: {error.message}</p>
  {/await}`,
      quiz: [
        {
          question: 'You have let count = 0; in a Svelte script block. How do you make a paragraph show the current count?',
          options: [
            '<p>count</p>',
            '<p>{count}</p>',
            '<p>{{count}}</p>',
            '<p v-bind:text="count"></p>',
          ],
          answer: 1,
        },
        {
          question: 'What does $: area = width * height; do in Svelte?',
          options: [
            'It declares a CSS variable named area',
            'It declares area as a constant that never changes',
            'It declares area as a reactive value that recalculates whenever width or height changes',
            'It is a syntax error — $ is not valid in a script block',
          ],
          answer: 2,
        },
        {
          question: 'What is the purpose of the key in {#each fruits as fruit (fruit)}?',
          options: [
            'It filters items from the array before rendering',
            'It is required by JavaScript syntax and has no effect on rendering',
            'It tells Svelte which property to use as the display label',
            'It helps Svelte efficiently update the DOM when items are added, removed, or reordered',
          ],
          answer: 3,
        },
      ],
      exercise: {
        prompt: 'Write a Svelte component with a reactive counter. Declare let count = 0 in the script block. Add an increment function that adds 1 to count. In the template, show the count in a paragraph and add a button labeled "Increment" that calls increment on click.',
        starterCode: `<script>
  let count = 0;

  function increment() {
    // Add 1 to count
  }
</script>

<!-- Show count in a paragraph -->
<!-- Button that calls increment on:click -->`,
        solution: `<script>
  let count = 0;

  function increment() {
    count += 1;
  }
</script>

<p>Count: {count}</p>
<button on:click={increment}>Increment</button>`,
      },
    },
    {
      id: 'svelte-3',
      title: 'Lesson 3: Components and Props',
      content: `Svelte components are reusable, self-contained building blocks. You import them like any ES module and use them as custom HTML elements in your template.

CREATING A COMPONENT
Save this as Card.svelte:

  <script>
    export let title;
    export let description = 'No description provided.';  // default value
  </script>

  <div class="card">
    <h2>{title}</h2>
    <p>{description}</p>
  </div>

  <style>
    .card { border: 1px solid #ccc; padding: 1rem; border-radius: 0.5rem; }
  </style>

IMPORTING AND USING A COMPONENT
  <script>
    import Card from './Card.svelte';
  </script>

  <Card title="Welcome" description="This is my first Svelte component." />
  <Card title="Second Card" />  <!-- uses default description -->

The export let syntax is how Svelte declares a prop. If no value is passed, the default is used. If no default exists, Svelte warns in development.

COMPONENT EVENTS
Components communicate upward using custom events dispatched with createEventDispatcher:

  <!-- Button.svelte -->
  <script>
    import { createEventDispatcher } from 'svelte';
    const dispatch = createEventDispatcher();

    function handleClick() {
      dispatch('clicked', { time: new Date() });
    }
  </script>

  <button on:click={handleClick}>Click me</button>

The parent listens with on:eventname:

  <script>
    import Button from './Button.svelte';

    function onClicked(event) {
      console.log('Clicked at', event.detail.time);
    }
  </script>

  <Button on:clicked={onClicked} />

The event.detail property holds the data you passed to dispatch().

FORWARDING EVENTS AND ATTRIBUTES
  on:click              — forwards the native click event to the parent
  {...$$restProps}      — passes all unknown attributes down to the root element

These are useful when building wrapper components around native elements.

SLOTS
Slots let you pass content into a component from outside:

  <!-- Panel.svelte -->
  <div class="panel">
    <slot />  <!-- content goes here -->
  </div>

  <!-- Usage -->
  <Panel>
    <p>This paragraph renders inside the panel.</p>
  </Panel>

Named slots let you have multiple insertion points.`,
      quiz: [
        {
          question: 'How do you declare a prop called "label" in a Svelte component?',
          options: [
            'props: { label: String }',
            'export let label;',
            'this.label = label;',
            '@Input() label: string;',
          ],
          answer: 1,
        },
        {
          question: 'You have a child component that dispatches a "submit" event. How do you listen for it in the parent?',
          options: [
            '<Child @submit={handler} />',
            '<Child v-on:submit={handler} />',
            '<Child on:submit={handler} />',
            '<Child addEventListener="submit" handler={handler} />',
          ],
          answer: 2,
        },
        {
          question: 'Where does slot content appear inside a component?',
          options: [
            'At the bottom of the component, after the last element',
            'Only in the component\'s <script> block',
            'At the location of the <slot /> element inside the component template',
            'In a separate rendered overlay above the page',
          ],
          answer: 2,
        },
        {
          question: 'What is the purpose of export let description = "default text"; in a component?',
          options: [
            'It makes description available to other JavaScript files outside the component',
            'It declares a prop called description with a fallback value used when the parent does not pass it',
            'It exports description as a named export from the .svelte file',
            'It sets description as a computed property that cannot be overridden',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a Svelte component called Badge that accepts a prop called label (export let label) and a prop called color with a default of "blue". Display the label in a span element and set the span\'s inline style to use the color for background-color.',
        starterCode: `<script>
  // Export the label prop (required)
  // Export the color prop with default 'blue'
</script>

<!-- Render a span with the label as text content -->
<!-- Set the background-color of the span to the color prop using style attribute -->`,
        solution: `<script>
  export let label;
  export let color = 'blue';
</script>

<span style="background-color: {color}; color: white; padding: 0.25rem 0.75rem; border-radius: 999px;">{label}</span>`,
      },
    },
    {
      id: 'svelte-4',
      title: 'Lesson 4: Events and Bindings',
      content: `Svelte provides a clean, declarative syntax for handling DOM events and two-way data binding that keeps your logic and your template in sync.

EVENT HANDLING
Use the on:eventname directive to listen for DOM events:

  <button on:click={handleClick}>Click</button>
  <input on:input={handleInput} />
  <form on:submit={handleSubmit}>…</form>

You can also write inline handlers:
  <button on:click={() => count += 1}>Add</button>

EVENT MODIFIERS
Modifiers are chained with a pipe (|) and modify how the event is handled:

  on:submit|preventDefault={submit}     — calls event.preventDefault() automatically
  on:click|stopPropagation={handler}    — stops the event bubbling up
  on:click|once={handler}               — the handler fires only the first time
  on:click|self={handler}               — only fires if the target is the element itself, not a child
  on:click|passive={handler}            — improves scroll performance for touch events

Multiple modifiers can be chained:
  on:click|stopPropagation|once={handler}

TWO-WAY BINDING WITH bind:value
Instead of wiring up an on:input handler manually, use bind: for two-way binding:

  <script>
    let name = '';
  </script>

  <input bind:value={name} placeholder="Your name" />
  <p>Hello, {name}!</p>

The input stays in sync with the name variable in both directions.

OTHER BIND DIRECTIVES
  bind:checked={isChecked}           — checkbox (boolean)
  bind:group={selectedFruit}         — radio buttons sharing the same group name
  bind:value with <select>           — dropdown selection
  bind:this={el}                     — reference to the DOM element itself

EXAMPLE — Form with bind:
  <script>
    let email = '';
    let subscribe = false;

    function submit() {
      console.log(email, subscribe);
    }
  </script>

  <form on:submit|preventDefault={submit}>
    <label>
      Email
      <input type="email" bind:value={email} required />
    </label>
    <label>
      <input type="checkbox" bind:checked={subscribe} />
      Subscribe to newsletter
    </label>
    <button type="submit">Subscribe</button>
  </form>

DOM ELEMENT REFERENCES
Use bind:this to get a direct reference to a DOM element for things like focus management:

  <script>
    let inputEl;

    function focusInput() {
      inputEl.focus();
    }
  </script>

  <input bind:this={inputEl} />
  <button on:click={focusInput}>Focus the input</button>`,
      quiz: [
        {
          question: 'Which directive prevents a form from refreshing the page when submitted?',
          options: [
            'on:submit|stop={handler}',
            'on:submit|preventDefault={handler}',
            'on:submit.prevent={handler}',
            '@submit.prevent={handler}',
          ],
          answer: 1,
        },
        {
          question: 'You want an input field to stay in sync with a variable called query. Which code is correct?',
          options: [
            '<input v-model={query} />',
            '<input :value={query} />',
            '<input bind:value={query} />',
            '<input two-way={query} />',
          ],
          answer: 2,
        },
        {
          question: 'What does bind:this={el} do when applied to an element?',
          options: [
            'It binds the element\'s text content to the variable el',
            'It binds the element\'s CSS class list to the variable el',
            'It stores a reference to the actual DOM element in the variable el',
            'It makes the element the current page title',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a Svelte component with a text input bound to a variable called searchTerm using bind:value. Display the current value of searchTerm in a paragraph below the input. Add a button that clears searchTerm (sets it back to empty string) using an inline on:click handler.',
        starterCode: `<script>
  let searchTerm = '';
</script>

<!-- Input bound to searchTerm -->
<!-- Paragraph showing searchTerm -->
<!-- Button that clears searchTerm on:click -->`,
        solution: `<script>
  let searchTerm = '';
</script>

<input bind:value={searchTerm} placeholder="Search…" />
<p>Searching for: {searchTerm}</p>
<button on:click={() => searchTerm = ''}>Clear</button>`,
      },
    },
    {
      id: 'svelte-5',
      title: 'Lesson 5: Stores',
      content: `Svelte stores solve the cross-component state problem: when two sibling components (or deeply nested components) need to share or react to the same piece of data, you lift that state into a store instead of threading props through every level.

WHAT IS A STORE?
A store is an object with a subscribe method. Any component that subscribes is notified whenever the value changes. Svelte ships three store factories in svelte/store:

  writable(initialValue)   — read and write
  readable(initialValue, start)  — read only
  derived(stores, fn)      — computed from other stores

CREATING AND USING A WRITABLE STORE
Create the store in its own file so multiple components can import it:

  // stores.js
  import { writable } from 'svelte/store';
  export const count = writable(0);

Use it in a component:

  <script>
    import { count } from './stores.js';
  </script>

  <button on:click={() => count.update(n => n + 1)}>Increment</button>
  <p>Count: {$count}</p>

THE $ SHORTHAND
Prefixing a store name with $ in a template automatically subscribes and unsubscribes. It is equivalent to:

  import { onDestroy } from 'svelte';
  let currentCount;
  const unsubscribe = count.subscribe(value => { currentCount = value; });
  onDestroy(unsubscribe);

The $ shorthand does all of this for you. Always prefer it.

STORE METHODS
  store.set(newValue)              — replace the value
  store.update(fn)                 — update with a function: n => n + 1
  store.subscribe(fn)              — manually subscribe (returns unsubscribe function)

DERIVED STORES
  import { writable, derived } from 'svelte/store';

  export const firstName = writable('Jane');
  export const lastName  = writable('Smith');
  export const fullName  = derived(
    [firstName, lastName],
    ([$firstName, $lastName]) => $firstName + ' ' + $lastName
  );

The derived store updates automatically whenever firstName or lastName changes.

READABLE STORES
Use readable() when the value comes from an external source that your component should not modify:

  import { readable } from 'svelte/store';

  export const time = readable(new Date(), (set) => {
    const interval = setInterval(() => set(new Date()), 1000);
    return () => clearInterval(interval);  // cleanup
  });

THE STORE CONTRACT
Any object with a subscribe method that follows the correct protocol is a valid Svelte store. This lets you create custom stores with extra methods:

  function createCounter() {
    const { subscribe, set, update } = writable(0);
    return {
      subscribe,
      increment: () => update(n => n + 1),
      decrement: () => update(n => n - 1),
      reset:     () => set(0),
    };
  }
  export const counter = createCounter();`,
      quiz: [
        {
          question: 'You import a writable store called theme from stores.js. How do you display its value in a template?',
          options: [
            '{theme.value}',
            '{theme.get()}',
            '{$theme}',
            '{theme()}',
          ],
          answer: 2,
        },
        {
          question: 'What does store.update(n => n + 1) do?',
          options: [
            'Checks whether the store value is correct before saving',
            'Sets the store to the return value of the function, passing the current value as the argument',
            'Subscribes to the store and runs the callback once per second',
            'Adds 1 to the store only if the current value is a number',
          ],
          answer: 1,
        },
        {
          question: 'Why should you prefer the $ shorthand over manually calling subscribe()?',
          options: [
            'The $ shorthand is faster because it uses the virtual DOM',
            'The $ shorthand automatically unsubscribes when the component is destroyed, preventing memory leaks',
            'The $ shorthand only works with writable stores, keeping your code more explicit',
            'There is no practical difference — both approaches are identical',
          ],
          answer: 1,
        },
        {
          question: 'You have stores A and B and want store C to always equal A + B. Which store type is correct?',
          options: [
            'writable([A, B])',
            'readable(A + B)',
            'derived([A, B], ([$A, $B]) => $A + $B)',
            'computed(() => A + B)',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a Svelte component that imports a writable store called cartCount from a stores.js file (assume the import is already set up: import { cartCount } from \'./stores.js\'). Display the store value in a paragraph using the $ shorthand. Add two buttons: one that calls cartCount.update(n => n + 1) and one that calls cartCount.set(0).',
        starterCode: `<script>
  import { cartCount } from './stores.js';
</script>

<!-- Show cartCount using the $ shorthand in a paragraph -->
<!-- Button to increment cartCount using update -->
<!-- Button to reset cartCount to 0 using set -->`,
        solution: `<script>
  import { cartCount } from './stores.js';
</script>

<p>Items in cart: {$cartCount}</p>
<button on:click={() => cartCount.update(n => n + 1)}>Add item</button>
<button on:click={() => cartCount.set(0)}>Clear cart</button>`,
      },
    },
    {
      id: 'svelte-6',
      title: 'Lesson 6: Transitions and Animations',
      content: `Svelte includes built-in support for transitions and animations that make it easy to add professional motion to your UI without any third-party libraries.

TRANSITIONS WITH svelte/transition
Transitions run when an element enters or leaves the DOM (usually controlled by an {#if} block):

  <script>
    import { fade, slide, fly } from 'svelte/transition';
    let visible = true;
  </script>

  <button on:click={() => visible = !visible}>Toggle</button>

  {#if visible}
    <p transition:fade>I fade in and out</p>
    <div transition:slide>I slide in and out</div>
    <img transition:fly={{ x: 200, duration: 300 }} src="photo.jpg" alt="…" />
  {/if}

AVAILABLE TRANSITIONS
  fade      — opacity 0 to 1
  slide     — height 0 to natural height
  fly       — moves from an offset position while fading
  scale     — scales from 0 to 1 while fading
  draw      — animates SVG stroke drawing
  crossfade — coordinates enter/leave of two elements (like a card flip)

ENTER AND LEAVE SEPARATELY
Use in: and out: to apply different transitions for entering and leaving:

  <div in:fly={{ x: -200 }} out:fade>…</div>

TRANSITION PARAMETERS
Most transitions accept a parameters object:

  transition:fly={{ x: 100, y: 50, duration: 400, delay: 100, easing: cubicOut }}

  duration  — milliseconds
  delay     — milliseconds before the transition starts
  easing    — easing function from svelte/easing (cubicOut, elasticOut, bounceOut, etc.)

ANIMATIONS WITH svelte/animate
The flip animation smoothly repositions list items when the list reorders. Apply it with animate:flip:

  <script>
    import { flip } from 'svelte/animate';
    let items = [1, 2, 3, 4, 5];
  </script>

  {#each items as item (item)}
    <div animate:flip={{ duration: 300 }}>{item}</div>
  {/each}

MOTION — TWEENED AND SPRING
For smooth number-based animations (progress bars, counters, gauges), use svelte/motion:

  import { tweened } from 'svelte/motion';
  import { cubicOut } from 'svelte/easing';

  const progress = tweened(0, { duration: 400, easing: cubicOut });

  // Later:
  progress.set(0.75);   // smoothly animates to 75%

  <progress value={$progress} max={1}></progress>

spring() works similarly but uses a physics-based spring model instead of a fixed duration.

ACCESSIBILITY NOTE
Always respect the user's motion preference. Wrap motion in a check:

  @media (prefers-reduced-motion: reduce) {
    * { transition: none !important; animation: none !important; }
  }

Svelte transitions do not automatically respect this — you must handle it in your CSS or conditionally skip the transition directive.`,
      quiz: [
        {
          question: 'You want a div to slide in when it appears and fade out when it is removed. Which code is correct?',
          options: [
            '<div animate:slide in:slide out:fade>…</div>',
            '<div in:slide out:fade>…</div>',
            '<div transition:slide transition:fade>…</div>',
            '<div motion:slide>…</div>',
          ],
          answer: 1,
        },
        {
          question: 'Which svelte/motion store is best for animating a progress bar smoothly over a fixed time duration?',
          options: [
            'writable() with a setTimeout',
            'derived() from a timer store',
            'tweened()',
            'readable() from svelte/store',
          ],
          answer: 2,
        },
        {
          question: 'What must you include in a list\'s each block for animate:flip to work correctly?',
          options: [
            'A bind:key directive on each item',
            'A unique key as the third argument: {#each items as item (item)}',
            'An id attribute on each rendered element',
            'The items must be sorted in ascending order',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a Svelte component that imports fade from svelte/transition. Declare let show = true. Add a button that toggles show. Conditionally render a paragraph inside an {#if show} block that uses transition:fade. The paragraph should say "I am visible!".',
        starterCode: `<script>
  import { fade } from 'svelte/transition';
  let show = true;
</script>

<!-- Button to toggle show -->
<!-- Conditionally render a paragraph with transition:fade when show is true -->`,
        solution: `<script>
  import { fade } from 'svelte/transition';
  let show = true;
</script>

<button on:click={() => show = !show}>Toggle</button>

{#if show}
  <p transition:fade>I am visible!</p>
{/if}`,
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = svelteModule;
if (typeof window !== 'undefined') window.svelteModule = svelteModule;
