import type { User } from '../Model/User';
import type { Post } from '../Model/Post';
import type { Comment } from '../Model/Comment';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const getJsonPlaceholderUsers = async (): Promise<User[]> => {
    const response = await fetch(`${BASE_URL}/users`);

    if (!response.ok) {
        throw new Error('Failed to fetch users');
    }

    return response.json();
};

export const getJsonPlaceholderPosts = async (): Promise<Post[]> => {
    const response = await fetch(`${BASE_URL}/posts`);

    if (!response.ok) {
        throw new Error('Failed to fetch posts');
    }

    return response.json();
};

export const getJsonPlaceholderComments = async (): Promise<Comment[]> => {
    const response = await fetch(`${BASE_URL}/comments`);

    if (!response.ok) {
        throw new Error('Failed to fetch comments');
    }

    return response.json();
};