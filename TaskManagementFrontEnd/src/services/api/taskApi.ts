import { apiClient } from '../client/apiClient';
import { API_CONFIG } from '../config/api.config';
import { getErrorMessage } from '../utils/errorHandler';
import type { ItemDto, CreateItemDto, UpdateItemDto, ApiResponse } from '../types/api.types';

/**
 * Task API service
 * Handles all CRUD operations for tasks
 */

const TASK_ENDPOINT = API_CONFIG.endpoints.tasks;

/**
 * Fetch all tasks
 */
export async function getAllTasks(): Promise<ApiResponse<ItemDto[]>> {
  try {
    const response = await apiClient.get<ItemDto[]>(TASK_ENDPOINT);
    return { data: response.data };
  } catch (error) {
    return { error: getErrorMessage(error) };
  }
}

/**
 * Fetch a single task by ID
 */
export async function getTaskById(id: number): Promise<ApiResponse<ItemDto>> {
  try {
    const response = await apiClient.get<ItemDto>(`${TASK_ENDPOINT}/${id}`);
    return { data: response.data };
  } catch (error) {
    return { error: getErrorMessage(error) };
  }
}

/**
 * Create a new task
 */
export async function createTask(task: CreateItemDto): Promise<ApiResponse<ItemDto>> {
  try {
    const response = await apiClient.post<ItemDto>(TASK_ENDPOINT, task);
    return { data: response.data };
  } catch (error) {
    return { error: getErrorMessage(error) };
  }
}

/**
 * Update an existing task
 */
export async function updateTask(id: number, task: UpdateItemDto): Promise<ApiResponse<ItemDto>> {
  try {
    const response = await apiClient.put<ItemDto>(`${TASK_ENDPOINT}/${id}`, task);
    return { data: response.data };
  } catch (error) {
    return { error: getErrorMessage(error) };
  }
}

/**
 * Delete a task
 */
export async function deleteTask(id: number): Promise<ApiResponse<void>> {
  try {
    await apiClient.delete(`${TASK_ENDPOINT}/${id}`);
    return { data: undefined };
  } catch (error) {
    return { error: getErrorMessage(error) };
  }
}
