<script setup>
import { auth } from '@/firebase/config'
import { collection, query , getDocs, orderBy, doc, updateDoc, deleteDoc } from 'firebase/firestore'
import { db } from '@/firebase/config'
import { onMounted, ref } from 'vue'

let posts = ref([])

const fetchPosts = async () => {
  const q = query(
    collection(db, "posts"),
    orderBy("createdAt", "desc")
  );
  const snapShot = await getDocs(q);

  posts.value = snapShot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }))
}

// Edit Modal
const editingPost = ref(null)

const startEdit = (post) => {
  editingPost.value = { ...post } // clone عشان cancel يشتغل
}

// Save with alert
const saveEditWithAlert = async () => {
  if (!editingPost.value) return;

  const { id, title, content } = editingPost.value;
  await updateDoc(doc(db, "posts", id), {
    title,
    content,
    updatedAt: new Date()
  });

  const index = posts.value.findIndex(p => p.id === id);
  if (index !== -1) posts.value[index] = { ...editingPost.value };

  alert("Post updated successfully!") // alert
  editingPost.value = null // close modal
}

const cancelEdit = () => {
  editingPost.value = null
}

const deletePost = async (id) => {
  if (!confirm("Are you sure you want to delete this post?")) return

  await deleteDoc(doc(db, "posts", id))
  fetchPosts();
}

onMounted(fetchPosts)

</script>

<template>
  <!-- Header -->
  <header class="bg-white shadow">
    <div class="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
      <h1 class="text-2xl font-bold">My Blog</h1>
      <div class="flex items-center gap-4">
        <span class="text-gray-600">Welcome, {{auth.currentUser.email}}</span>
        <button class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
          Logout
        </button>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="max-w-6xl mx-auto px-4 py-6">

    <!-- New Post Button -->
    <div class="mb-6">
      <router-link to="/createpost" class="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700">
        + New Post
      </router-link>
    </div>

    <!-- Blog Cards -->
    <div v-for="post in posts" :key="post.id" class="bg-white rounded shadow p-6 mb-6">
      <div class="flex justify-between items-center">
        <h2 class="text-xl font-semibold">{{post.title}}</h2>
        <span class="text-sm text-gray-500">{{post.createdAt.toDate().toLocaleString()}}</span>
      </div>

      <p class="text-gray-600 mt-3">{{ post.content }}</p>

      <div class="flex gap-4 mt-4 text-sm">
        <button class="text-blue-600 hover:underline">Read More</button>
        <button @click="startEdit(post)" class="text-green-600 hover:underline">Edit</button>
        <button @click="deletePost(post.id)" class="text-red-600 hover:underline">Delete</button>
      </div>
    </div>

<!-- Edit Modal -->
<div
  v-if="editingPost"
  class="fixed inset-0 z-50 flex items-center justify-center"
>
  <!-- Overlay  -->
  <div class="fixed inset-0 bg-black bg-opacity-10"></div>

  <!-- Modal Content -->
  <div class="bg-white rounded-lg shadow-lg w-full max-w-md p-6 z-10 relative">
    <h2 class="text-xl font-semibold mb-4">Edit Post</h2>

    <input
      v-model="editingPost.title"
      class="w-full border px-4 py-2 rounded mb-3"
      placeholder="Title"
    />

    <textarea
      v-model="editingPost.content"
      rows="5"
      class="w-full border px-4 py-2 rounded mb-3"
      placeholder="Content"
    ></textarea>

    <div class="flex justify-end gap-3 mt-4">
      <button
        @click="saveEditWithAlert"
        class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >Save</button>
      <button
        @click="cancelEdit"
        class="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
      >Cancel</button>
    </div>
  </div>
</div>
  </main>

</template>


<style scoped>
</style>
