import { Post, CategoryItem, EditorialTask, UserProfile } from '@/types/posts';

export const defaultCategories: CategoryItem[] = [];

export const defaultTasks: EditorialTask[] = [];

export const defaultUserProfile: UserProfile = {
  name: 'Amministratore',
  email: 'admin@veltrionhub.it',
  role: 'Admin',
  bio: '',
  avatar: '',
  company: 'VeltrionHub',
};

const posts: Post[] = [];

export default posts;
