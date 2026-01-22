// Legacy file - re-exports from new modular structure
// This file is kept for backward compatibility
// New code should import from '@/services' or '@/services/api'

export * from './api';
export type { ItemDto, CreateItemDto, UpdateItemDto, ApiResponse } from './types/api.types';
export { apiClient } from './client/apiClient';
