// TypeScript interfaces matching your C# DTOs

export interface ItemDto {
  id: number;
  title: string;
  description: string | null;
  isCompleted: boolean;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

export interface CreateItemDto {
  title: string;
  description?: string | null;
}

export interface UpdateItemDto {
  title?: string | null;
  description?: string | null;
  isCompleted?: boolean;
}

// API Response wrapper for consistent error handling
export interface ApiResponse<T> {
  data?: T;
  error?: string;
}
