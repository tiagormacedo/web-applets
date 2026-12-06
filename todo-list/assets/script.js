// IIFE (Immediately Invoked Function Expression): wraps everything in a
// private function scope and runs it right away. (Good practice to use.)
(() => {
  // Enable strict-mode: stricter parsing; silent failures become explicit
  // errors instead of being ignored. (Good practice to use.)
  'use strict';

  // Fallback for a failed/blocked Vue load. Without this guard the IIFE would
  // die and the user would be left with a blank page.
  if (typeof Vue === 'undefined') {
    const main = document.getElementById('app');
    if (main) {
      // Un-hide `main` by removing its v-cloak.
      main.removeAttribute('v-cloak');
      // Put a friendly message in it.
      main.innerHTML =
        '<p class="empty-state">Could not load the app. Check your connection and reload.</p>';
    }
    // Bail out instead of crashing.
    return;
  }

  // Local storage key that will be used to save the to-do list.
  const STORAGE_KEY = 'todo-items';

  // Function that loads the saved task list from localStorage, validates it,
  // and normalizes it.
  function readItems() {
    try {
      // Read the raw string, substitute '[]' when the key is missing/empty,
      // and parse it into an object that will become the `items` list later.
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      // If the parsed value isn't an array (corrupt or foreign data), treat
      // the store as empty rather than crashing later on.
      if (!Array.isArray(stored)) return [];
      // Otherwise, build the return value from the parsed array...
      return stored
        // ...keeping only "plausible" entries: items with string labels.
        .filter(item => item && typeof item.label === 'string')
        // ...then project each surviving entry into the canonical item
        // shape, dropping any unexpected fields the storage may contain.
        .map((item, index) => ({
          // Coerce the id to a string; when absent/nullish, fall back to the
          // entry's position in the array as a last-resort identifier.
          id: String(item.id ?? index),
          // The label was just validated as a string; pass it through as-is.
          label: item.label,
          // Coerce `done` into a real boolean (missing/undefined → false).
          done: Boolean(item.done)
        }));
    } catch (error) {
      // Any failure above (invalid JSON, blocked storage, …) is logged as a
      // non-fatal warning with the original error attached for debugging.
      console.warn('Could not read saved tasks from localStorage.', error);
      // Degrade gracefully: the app starts with an empty list instead of dying.
      return [];
    }
  }

  // Standard line in all Vue 3 apps.
  const { createApp } = Vue;

  // Instantiate the application. (Also a standard line in all Vue 3 apps.)
  const app = createApp({
    // `data` is a factory function (required by Vue) returning the reactive
    // state (a.k.a. data) that the HTML will bind to (a.k.a. use).
    data() {
      return {
        // Initial task list, populated from localStorage.
        items: readItems(),
        // Text variable used for new tasks' description. Always trimmed,
        // because the input uses `v-model.trim`.
        newLabel: '',
        // Copy of the id of the task currently being edited; null means
        // "not editing".
        editingId: null,
        // Copy of the label of the task being edited (scratch field).
        editLabel: ''
      };
    },

    // Computed properties: derived values that Vue caches and re-evaluates
    // only when their reactive dependencies change.
    computed: {
      // Message displayed at the bottom of the app counting tasks that are
      // not done.
      summary() {
        const remaining = this.items.filter(item => !item.done).length;
        return `You have ${remaining} ${remaining === 1 ? 'item' : 'items'} remaining.`;
      }
    },

    // Methods: functions that are used in the HTML.
    methods: {
      // Saves the current task list on localStorage.
      persistItems() {
        try {
          // Store the JSON-serialized items array under the fixed key.
          localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items));
        } catch (error) {
          // Log a console warning, silent to the user.
          console.warn('Could not save tasks to localStorage.', error);
        }
      },

      // Adds a new task using the current contents of the `newLabel` input.
      addItem() {
        // Do nothing for empty or whitespace-only submissions.
        const label = this.newLabel;
        if (!label) return;
        // Otherwise, generate a random id ...
        const id = globalThis.crypto?.randomUUID
          ? globalThis.crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
        // ... and append the new (not-done) task to the items list.
        this.items.push({ id, label, done: false });
        // Clear the input so it's ready for the next entry.
        this.newLabel = '';
        // Save the updated list on local storage.
        this.persistItems();
      },

      // Record which task is being edited.
      startEdit(item) {
        this.editingId = item.id;
        this.editLabel = item.label;
      },

      // Commits the in-progress edit back onto the given task.
      saveEdit(item) {
        // Do nothing for empty or whitespace-only submissions.
        const label = this.editLabel;
        if (!label) return;
        // Otherwise, change the task's label ...
        item.label = label;
        // ... and save the change.
        this.persistItems();
        // Exit edit mode and clear the scratch field.
        this.cancelEdit();
      },

      // Clear the information about the task being edited and give the
      // keyboard focus back to the edited item's "Edit" button (a11y:
      // otherwise focus would fall back to <body> when the form unmounts).
      cancelEdit() {
        const editedId = this.editingId;
        this.editingId = null;
        this.editLabel = '';
        this.$nextTick(() =>
          document.querySelector(`[data-edit-btn="${editedId}"]`)?.focus());
      },

      // Remove a task with the given id from the list.
      deleteItem(id) {
        this.items = this.items.filter(item => item.id !== id);
        this.persistItems();
      }
    }
  });

  // Custom directive used in the HTML as `v-focus`. It focuses the input and
  // selects its contents, so typing overwrites the old label in one go.
  app.directive('focus', {
    mounted(el) {
      el.focus();
      el.select?.();
    }
  });

  // Finally, mount the app onto the DOM element matching the #app selector.
  // Standard line in Vue 3 apps.
  app.mount('#app');
})();
