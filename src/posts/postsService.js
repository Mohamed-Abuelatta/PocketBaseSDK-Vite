import PocketBase from 'pocketbase';

const pb = new PocketBase('http://127.0.0.1:8090');

// جلب جميع المنشورات
export async function getAllPosts() {
  try {
    const posts = await pb.collection('posts').getFullList();
    return posts;
  } catch (error) {
    console.error('Error fetching posts:', error);
    throw error;
  }
}

// جلب منشور واحد بالـ id
export async function getPostById(id) {
  try {
    const post = await pb.collection('posts').getOne(id);
    return post;
  } catch (error) {
    console.error(`Error fetching post with id ${id}:`, error);
    throw error;
  }
}

// إنشاء منشور جديد
export async function createPost(data) {
  try {
    const newPost = await pb.collection('posts').create(data);
    return newPost;
  } catch (error) {
    console.error('Error creating post:', error);
    throw error;
  }
}

// تحديث منشور موجود بالـ id
export async function updatePost(id, data) {
  try {
    const updatedPost = await pb.collection('posts').update(id, data);
    return updatedPost;
  } catch (error) {
    console.error(`Error updating post with id ${id}:`, error);
    throw error;
  }
}

// حذف منشور بالـ id
export async function deletePost(id) {
  try {
    await pb.collection('posts').delete(id);
    return true;
  } catch (error) {
    console.error(`Error deleting post with id ${id}:`, error);
    throw error;
  }
}
