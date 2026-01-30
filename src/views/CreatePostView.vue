<script setup>
import { db } from '@/firebase/config';
import { addDoc, collection} from 'firebase/firestore';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { auth } from '@/firebase/config';


const router = useRouter();
const title = ref('');
const content = ref('');

const createPost = async () => {

    await addDoc(collection(db, 'posts'), {
        title: title.value,
        content: content.value,
        author: auth.currentUser.email,
        email: auth.currentUser.email,
        createdAt: new Date()
    })
    
    router.push('/home')
}
</script>


<template>

    <div class="min-h-screen flex items-center justify-center px-4">
    <div class="bg-white w-full max-w-lg rounded-lg shadow p-6">

      <h2 class="text-2xl font-bold mb-6 text-center">
        Add New Post
      </h2>

      <!-- Form -->
      <form @submit.prevent="createPost">
        <!-- Title -->
        <div class="mb-4">
          <label class="block text-gray-700 font-medium mb-2">
            Title
          </label>
          <input
          v-model="title"
            type="text"
            placeholder="Enter post title"
            class="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <!-- Content -->
        <div class="mb-6">
          <label class="block text-gray-700 font-medium mb-2">
            Content
          </label>
          <textarea
          v-model="content"
            rows="5"
            placeholder="Write your post content..."
            class="w-full px-4 py-2 border rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        <!-- Buttons -->
        <div class="flex gap-3">
          <button
            type="submit"
            class="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
          >
            Save Post
          </button>

          <button
            type="reset"
            class="bg-gray-300 text-gray-700 px-5 py-2 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </form>

    </div>
  </div>

</template>

<style scoped>
</style>
