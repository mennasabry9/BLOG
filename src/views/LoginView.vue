<script setup>
import { ref } from 'vue'
import { auth } from '@/firebase/config'
import { useRouter } from 'vue-router'
import { signInWithEmailAndPassword } from 'firebase/auth'

const email = ref(null);
const password = ref(null);
const router = useRouter();
const errMassage = ref(null)


const login = async () => {

  if (email.value == null) {
    errMassage.value = 'Please enter valid email'
    return
  }
  if (password.value == null) {
    errMassage.value = 'Please enter valid password'
    return
  }

  try {
    await signInWithEmailAndPassword(
      auth,
      email.value,
      password.value
    )

    router.push('/home')
  } catch (error) {
    errMassage.value = error.message
  }
}
</script>

<template>
  <!-- component -->
  <div class="min-h-screen bg-gray-100 flex items-center justify-center p-4">
    <div class="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
      <h2 class="text-2xl font-bold text-gray-900 mb-6 text-center">Sign In</h2>

      <form @submit.prevent="login" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            name="email"
            v-model="email"
            type="email"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <input
            name="password"
            v-model="password"
            type="password"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            placeholder="password"
          />
        </div>

        <div class="flex items-center justify-between">
          <label class="flex items-center">
            <input
              type="checkbox"
              class="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span class="ml-2 text-sm text-gray-600">Remember me</span>
          </label>
          <a href="#" class="text-sm text-indigo-600 hover:text-indigo-500">Forgot password?</a>
        </div>

        <button
          type="submit"
          class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors"
        >
          Sign In
        </button>
      </form>
        <p v-if="errMassage" class="text-red-500 text-center mt-4">
          {{ errMassage }}
        </p>

      <div class="mt-6 text-center text-sm text-gray-600">
        Don't have an account?
        <a href="#" class="text-indigo-600 hover:text-indigo-500 font-medium">Sign up</a>
      </div>
            <div>
              <a href="#" class="text-indigo-600 hover:text-indigo-500 font-medium">Sign up</a>
            </div>
    </div>
  </div>


</template>

<style scoped></style>
