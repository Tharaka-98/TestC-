<!--
  ============================================
  TaskList Component
  ============================================
  
  PURPOSE:
  This component displays a list of tasks fetched from the backend API.
  It shows task details (title, description, completion status) and provides
  action buttons for editing and deleting tasks.
  
  FEATURES:
  - Fetches and displays all tasks on component mount
  - Shows task title, description, and completion status
  - Provides edit and delete buttons for each task
  - Handles loading and error states
  - Styled with Tailwind CSS for a modern, responsive design
  
  USAGE:
  Import and use in your parent component:
  <TaskList />
  
  ============================================
-->

<script setup lang="ts">
// ============================================
// IMPORTS
// ============================================
import { ref, onMounted } from 'vue';
import { getTasks, deleteTask, type Task } from '@/services/taskService';

// ============================================
// REACTIVE STATE
// ============================================
// Array to store the list of tasks
const tasks = ref<Task[]>([]);

// Loading state to show spinner while fetching data
const isLoading = ref(false);

// Error message to display if API call fails
const errorMessage = ref<string | null>(null);

// ============================================
// FUNCTIONS
// ============================================

/**
 * Loads all tasks from the API
 * Called on component mount and after delete operations
 */
async function loadTasks() {
  isLoading.value = true;
  errorMessage.value = null;
  
  try {
    // Fetch tasks from the backend API
    tasks.value = await getTasks();
  } catch (error) {
    // Handle errors gracefully
    errorMessage.value = 'Failed to load tasks. Please try again later.';
    console.error('Error loading tasks:', error);
  } finally {
    isLoading.value = false;
  }
}

/**
 * Handles task deletion
 * @param taskId - The ID of the task to delete
 */
async function handleDelete(taskId: number) {
  // Confirm before deleting
  if (!confirm('Are you sure you want to delete this task?')) {
    return;
  }
  
  try {
    // Call the delete API
    await deleteTask(taskId);
    // Reload the task list after successful deletion
    await loadTasks();
  } catch (error) {
    // Show error message if deletion fails
    errorMessage.value = 'Failed to delete task. Please try again.';
    console.error('Error deleting task:', error);
  }
}

/**
 * Handles task edit action
 * @param task - The task object to edit
 * 
 * NOTE: This is a placeholder function. You can:
 * - Navigate to an edit page
 * - Open a modal/dialog for editing
 * - Emit an event to parent component
 */
function handleEdit(task: Task) {
  // TODO: Implement edit functionality
  // Example: emit('edit-task', task) or router.push(`/tasks/${task.id}/edit`)
  console.log('Edit task:', task);
  alert(`Edit functionality for task "${task.title}" - To be implemented`);
}

// ============================================
// LIFECYCLE HOOKS
// ============================================
// Load tasks when component is mounted
onMounted(() => {
  loadTasks();
});
</script>

<template>
  <div class="task-list-container">
    <!-- ============================================
         HEADER SECTION
         ============================================ -->
    <div class="mb-6">
      <h2 class="text-2xl font-bold text-gray-800 mb-2">Task List</h2>
      <p class="text-gray-600">Manage your tasks below</p>
    </div>

    <!-- ============================================
         ERROR MESSAGE
         ============================================ -->
    <div 
      v-if="errorMessage" 
      class="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg"
    >
      {{ errorMessage }}
    </div>

    <!-- ============================================
         LOADING STATE
         ============================================ -->
    <div v-if="isLoading" class="flex justify-center items-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      <span class="ml-3 text-gray-600">Loading tasks...</span>
    </div>

    <!-- ============================================
         EMPTY STATE
         ============================================ -->
    <div 
      v-else-if="tasks.length === 0" 
      class="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300"
    >
      <p class="text-gray-500 text-lg">No tasks found</p>
      <p class="text-gray-400 text-sm mt-2">Create your first task to get started!</p>
    </div>

    <!-- ============================================
         TASK LIST
         ============================================ -->
    <div v-else class="space-y-4">
      <!-- 
        Loop through each task and display it in a card
        Each card shows: title, description, completion status, and action buttons
      -->
      <div
        v-for="task in tasks"
        :key="task.id"
        class="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-200"
      >
        <!-- Task Header Row -->
        <div class="flex items-start justify-between mb-4">
          <!-- Task Title and Status -->
          <div class="flex-1">
            <h3 
              class="text-xl font-semibold text-gray-800 mb-2"
              :class="{ 'line-through text-gray-500': task.isCompleted }"
            >
              {{ task.title }}
            </h3>
            
            <!-- Completion Status Badge -->
            <span
              class="inline-block px-3 py-1 rounded-full text-sm font-medium"
              :class="task.isCompleted 
                ? 'bg-green-100 text-green-800' 
                : 'bg-yellow-100 text-yellow-800'"
            >
              {{ task.isCompleted ? 'Completed' : 'Pending' }}
            </span>
          </div>
        </div>

        <!-- Task Description -->
        <div class="mb-4">
          <p 
            class="text-gray-600"
            :class="{ 'line-through text-gray-400': task.isCompleted }"
          >
            {{ task.description || 'No description provided' }}
          </p>
        </div>

        <!-- Task Metadata (Dates) -->
        <div class="mb-4 text-xs text-gray-400 space-y-1">
          <p>Created: {{ new Date(task.createdAt).toLocaleDateString() }}</p>
          <p v-if="task.updatedAt !== task.createdAt">
            Updated: {{ new Date(task.updatedAt).toLocaleDateString() }}
          </p>
        </div>

        <!-- Action Buttons -->
        <div class="flex gap-3 pt-4 border-t border-gray-200">
          <!-- Edit Button -->
          <button
            @click="handleEdit(task)"
            class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 font-medium"
          >
            Edit
          </button>

          <!-- Delete Button -->
          <button
            @click="handleDelete(task.id)"
            class="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors duration-200 font-medium"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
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

.task-list-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1.5rem;
}
</style>