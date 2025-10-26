import { http } from '../../../shared/services/http';
import type { Post } from '../types/Post';

export async function fetchPosts() {
  const { data } = await http.get<Post[]>('/posts');
  return data;
}
