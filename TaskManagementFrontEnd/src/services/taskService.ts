// Simple API Service - Easy to remember for interviews
// All in one file: types, axios setup, and functions
//
// USAGE EXAMPLE in Vue component:
// ============================================
// import { getTasks, createTask, updateTask, type Task } from '@/services/taskService';
//
// const tasks = ref<Task[]>([]);
//
// // Get all tasks
// async function loadTasks() {
//   try {
//     tasks.value = await getTasks();
//   } catch (error) {
//     console.error('Failed to load tasks');
//   }
// }
//
// // Create task
// async function addTask() {
//   try {
//     const newTask = await createTask({ title: 'New Task', description: 'Description' });
//     tasks.value.push(newTask);
//   } catch (error) {
//     console.error('Failed to create task');
//   }
// }
//
// // Update task
// async function toggleComplete(task: Task) {
//   try {
//     await updateTask(task.id, { isCompleted: !task.isCompleted });
//     await loadTasks(); // Refresh list
//   } catch (error) {
//     console.error('Failed to update task');
//   }
// }

import axios from 'axios';

// ============================================
// TYPES (matching your C# backend)
// ============================================
export interface Task {
  id: number;
  title: string;
  description: string | null;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTask {
  title: string;
  description?: string | null;
}

export interface UpdateTask {
  title?: string | null;
  description?: string | null;
  isCompleted?: boolean;
}

// ============================================
// AXIOS SETUP
// ============================================
const api = axios.create({
  baseURL: 'http://localhost:5004/api/Task',
  headers: { 'Content-Type': 'application/json' },
});

// ============================================
// API FUNCTIONS
// ============================================

// Get all tasks
export async function getTasks() {
  try {
    const response = await api.get<Task[]>('');
    return response.data;
  } catch (error) {
    console.error('Error fetching tasks:', error);
    throw error;
  }
}

// Get task by ID
export async function getTask(id: number) {
  try {
    const response = await api.get<Task>(`/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching task:', error);
    throw error;
  }
}


// Create task
export async function createTask(task: CreateTask) {
  try {
    const response = await api.post<Task>('', task);
    return response.data;
  } catch (error) {
    console.error('Error creating task:', error);
    throw error;
  }
}


// Update task
export async function updateTask(id: number, task: UpdateTask) {
  try {
    const response = await api.put<Task>(`/${id}`, task);
    return response.data;
  } catch (error) {
    console.error('Error updating task:', error);
    throw error;
  }
}

// Delete task
export async function deleteTask(id: number) {
  try {
    await api.delete(`/${id}`);
  } catch (error) {
    console.error('Error deleting task:', error);
    throw error;
  }
}
