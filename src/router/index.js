import { createRouter, createWebHistory } from 'vue-router'

import LoginView from '@/views/LoginView.vue'
import HomeView from '@/views/HomeView.vue'
import RegisterView from '@/views/RegisterView.vue'
import { auth } from '@/firebase/config'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'login',
      path: '/login',
      component: LoginView,
      meta: { requireAuth: false }
    },
    {
      name: 'home',
      path: '/home',
      component: HomeView,
      meta: { requireAuth: true }
    },
    {
      name: 'register',
      path: '/register',
      component: RegisterView,
      meta: { requireAuth: false }
    },
    {
      name :'cteatepost',
      path: '/createpost',
      component: () => import('@/views/CreatePostView.vue'),
      meta: { requireAuth: true }
    }
  ],
})

router.beforeEach((to, from, next) => {
  const user = auth.currentUser;
  const requireAuth = to.matched.some(record => record.meta.requireAuth);

  if (requireAuth && !user) {
    next('/login');
  } else {
    next();
  }
});

export default router
