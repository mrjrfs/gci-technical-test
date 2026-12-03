export interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  author: {
    id: number;
    name: string;
  };
  is_owner: boolean;
  created_at: string;
  updated_at: string;
}

export interface PublicPost {
  id: number;
  title: string;
  content: string;
  author: {
    name: string;
  };
  created_at: string;
  updated_at: string;
}

export interface PaginationLinks {
  first: string | null;
  last: string | null;
  prev: string | null;
  next: string | null;
}

export interface PaginationMeta {
  current_page: number;
  from: number | null;
  last_page: number;
  per_page: number;
  to: number | null;
  total: number;
}

export interface PaginatedPosts<T = Post> {
  data: T[];
  links: PaginationLinks;
  meta: PaginationMeta;
}

export type FieldErrors = Record<string, string[]>;

export interface ApiErrorPayload {
  message?: string;
  errors?: FieldErrors;
}
