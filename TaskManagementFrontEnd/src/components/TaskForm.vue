<!--
  ============================================
  TaskForm Component
  ============================================
  
  PURPOSE:
  This component provides a form for creating new tasks or editing existing tasks.
  It includes input fields for task title, description, and a checkbox for
  completion status. The form handles validation and submission to the backend API.
  
  FEATURES:
  - Create new tasks or edit existing ones
  - Input validation (title is required)
  - Form reset after successful submission
  - Loading and error states
  - Emits events for parent component integration
  - Styled with Tailwind CSS for a modern, responsive design
  
  USAGE:
  For creating a new task:
  <TaskForm @task-saved="handleTaskSaved" />
  
  For editing an existing task:
  <TaskForm :task="existingTask" @task-saved="handleTaskSaved" />
  
  PROPS:
  - task (optional): Task object to edit. If not provided, form is in create mode.
  
  EVENTS:
  - task-saved: Emitted when a task is successfully created or updated
  
  ============================================
-->

<script setup lang="ts">
// ============================================
// IMPORTS
// ============================================
import { ref, watch, onMounted } from 'vue';
import { createTask, updateTask, type Task, type CreateTask, type UpdateTask } from '@/services/taskService';

// ============================================
// PROPS & EMITS
// ============================================
interface Props {
  task?: Task | null;
}

const props = withDefaults(defineProps<Props>(), {
  task: null,
});

// Emit event when task is successfully saved
const emit = defineEmits<{
  'task-saved': [task: Task];
}>();

// ============================================
// REACTIVE STATE
// ============================================
// Form data - holds the current values of all form fields
const formData = ref({
  title: '',
  description: '',
  isCompleted: false,
});

// Loading state - shows spinner while submitting
const isLoading = ref(false);

// Error message - displays validation or API errors
const errorMessage = ref<string | null>(null);

// Success message - shows confirmation after successful save
const successMessage = ref<string | null>(null);

// Determines if we're in edit mode (task prop provided) or create mode
const isEditMode = ref(false);

// ============================================
// FUNCTIONS
// ============================================

/**
 * Initializes the form with task data if editing
 * Called when component mounts or when task prop changes
 */
function initializeForm() {
  if (props.task) {
    // Edit mode: populate form with existing task data
    isEditMode.value = true;
    formData.value = {
      title: props.task.title,
      description: props.task.description || '',
      isCompleted: props.task.isCompleted,
    };
  } else {
    // Create mode: reset form to empty state
    isEditMode.value = false;
    formData.value = {
      title: '',
      description: '',
      isCompleted: false,
    };
  }
  // Clear any previous messages
  errorMessage.value = null;
  successMessage.value = null;
}

/**
 * Validates the form data before submission
 * @returns true if valid, false otherwise
 */
function validateForm(): boolean {
  // Clear previous error messages
  errorMessage.value = null;

  // Title is required
  if (!formData.value.title.trim()) {
    errorMessage.value = 'Title is required';
    return false;
  }

  // Title should not be too long (optional validation)
  if (formData.value.title.length > 200) {
    errorMessage.value = 'Title must be less than 200 characters';
    return false;
  }

  return true;
}

/**
 * Handles form submission
 * Creates a new task or updates an existing one based on mode
 */
async function handleSubmit() {
  // Validate form before submission
  if (!validateForm()) {
    return;
  }

  isLoading.value = true;
  errorMessage.value = null;
  successMessage.value = null;

  try {
    let savedTask: Task;

    if (isEditMode.value && props.task) {
      // Update existing task
      const updateData: UpdateTask = {
        title: formData.value.title.trim(),
        description: formData.value.description.trim() || null,
        isCompleted: formData.value.isCompleted,
      };

      savedTask = await updateTask(props.task.id, updateData);
      successMessage.value = 'Task updated successfully!';
    } else {
      // Create new task
      const createData: CreateTask = {
        title: formData.value.title.trim(),
        description: formData.value.description.trim() || null,
      };

      savedTask = await createTask(createData);
      successMessage.value = 'Task created successfully!';
      
      // Reset form after successful creation
      formData.value = {
        title: '',
        description: '',
        isCompleted: false,
      };
    }

    // Emit event to parent component
    emit('task-saved', savedTask);

    // Clear success message after 3 seconds
    setTimeout(() => {
      successMessage.value = null;
    }, 3000);
  } catch (error) {
    // Handle API errors
    errorMessage.value = isEditMode.value
      ? 'Failed to update task. Please try again.'
      : 'Failed to create task. Please try again.';
    console.error('Error saving task:', error);
  } finally {
    isLoading.value = false;
  }
}

/**
 * Resets the form to its initial state
 */
function resetForm() {
  initializeForm();
}

// ============================================
// WATCHERS
// ============================================
// Watch for changes to the task prop (useful when switching between tasks)
watch(
  () => props.task,
  () => {
    initializeForm();
  },
  { deep: true }
);

// ============================================
// LIFECYCLE HOOKS
// ============================================
// Initialize form when component mounts
onMounted(() => {
  initializeForm();
});
</script>

<template>
  <div class="task-form-container">
    <!-- ============================================
         FORM HEADER
         ============================================ -->
    <div class="mb-6">
      <h2 class="mb-2 text-2xl font-bold text-gray-800">
        {{ isEditMode ? 'Edit Task' : 'Create New Task' }}
      </h2>
      <p class="text-gray-600">
        {{ isEditMode ? 'Update the task details below' : 'Fill in the form below to create a new task' }}
      </p>
    </div>

    <!-- ============================================
         ERROR MESSAGE
         ============================================ -->
    <div
      v-if="errorMessage"
      class="p-4 mb-4 text-red-700 bg-red-100 rounded-lg border border-red-400"
    >
      {{ errorMessage }}
    </div>

    <!-- ============================================
         SUCCESS MESSAGE
         ============================================ -->
    <div
      v-if="successMessage"
      class="p-4 mb-4 text-green-700 bg-green-100 rounded-lg border border-green-400"
    >
      {{ successMessage }}
    </div>

    <!-- ============================================
         FORM
         ============================================ -->
    <form @submit.prevent="handleSubmit" class="space-y-6">
      <!-- Title Input Field -->
      <div>
        <label
          for="title"
          class="block mb-2 text-sm font-medium text-gray-700"
        >
          Title <span class="text-red-500">*</span>
        </label>
        <input
          id="title"
          v-model="formData.title"
          type="text"
          required
          placeholder="Enter task title"
          class="px-4 py-2 w-full rounded-lg border border-gray-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :disabled="isLoading"
        />
        <p class="mt-1 text-xs text-gray-500">
          A brief title describing the task (required)
        </p>
      </div>

      <!-- Description Input Field -->
      <div>
        <label
          for="description"
          class="block mb-2 text-sm font-medium text-gray-700"
        >
          Description
        </label>
        <textarea
          id="description"
          v-model="formData.description"
          rows="4"
          placeholder="Enter task description (optional)"
          class="px-4 py-2 w-full rounded-lg border border-gray-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
          :disabled="isLoading"
        ></textarea>
        <p class="mt-1 text-xs text-gray-500">
          Additional details about the task (optional)
        </p>
      </div>

      <!-- Completion Status Checkbox -->
      <div class="flex items-center">
        <input
          id="isCompleted"
          v-model="formData.isCompleted"
          type="checkbox"
          class="w-5 h-5 text-blue-600 rounded border-gray-300 cursor-pointer focus:ring-blue-500 focus:ring-2"
          :disabled="isLoading"
        />
        <label
          for="isCompleted"
          class="ml-3 text-sm font-medium text-gray-700 cursor-pointer"
        >
          Mark as completed
        </label>
      </div>

      <!-- Action Buttons -->
      <div class="flex gap-4 pt-4">
        <!-- Submit Button -->
        <button
          type="submit"
          :disabled="isLoading"
          class="flex-1 px-6 py-3 font-medium text-white bg-blue-600 rounded-lg transition-colors duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="!isLoading">
            {{ isEditMode ? 'Update Task' : 'Create Task' }}
          </span>
          <span v-else class="flex justify-center items-center">
            <svg
              class="mr-3 -ml-1 w-5 h-5 text-white animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            {{ isEditMode ? 'Updating...' : 'Creating...' }}
          </span>
        </button>

        <!-- Reset Button (only show in create mode) -->
        <button
          v-if="!isEditMode"
          type="button"
          @click="resetForm"
          :disabled="isLoading"
          class="px-6 py-3 font-medium text-gray-700 bg-gray-200 rounded-lg transition-colors duration-200 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Reset
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
/* 
  ============================================
  COMPONENT STYLES
  ============================================
  
  Most styling is handled by Tailwind CSS classes in the template.
  This section is reserved for any custom styles that can't be
  achieved with Tailwind utilities.
*/

.task-form-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 1.5rem;
}
</style>