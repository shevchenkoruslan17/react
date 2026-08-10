const BASE_URL = 'https://dummyjson.com';

export const getDummyJsonUsers = async () => {
    const response = await fetch(`${BASE_URL}/users`);

    if (!response.ok) {
        throw new Error('Failed to fetch users');
    }

    const data = await response.json();

    return data.users;
};

export const getDummyJsonPosts = async () => {
    const response = await fetch(`${BASE_URL}/posts`);

    if (!response.ok) {
        throw new Error('Failed to fetch posts');
    }

    const data = await response.json();

    return data.posts;
};

export const getDummyJsonComments = async () => {
    const response = await fetch(`${BASE_URL}/comments`);

    if (!response.ok) {
        throw new Error('Failed to fetch comments');
    }

    const data = await response.json();

    return data.comments;
};