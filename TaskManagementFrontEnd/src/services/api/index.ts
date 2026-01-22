// Barrel export - re-export all API functions for easy importing
export * from './taskApi';

// Re-export types for convenience
export type { ItemDto, CreateItemDto, UpdateItemDto, ApiResponse } from '../types/api.types';

// Re-export apiClient if needed for direct access
export { apiClient } from '../client/apiClient';
