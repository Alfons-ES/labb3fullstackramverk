import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import BooksView from '../views/BooksView.vue'
import InfoView from '../views/InfoView.vue'

const routes = [
    { path: '/', name: 'home', component: HomeView },
    { path: '/books', name: 'books', component: BooksView },
    { path: '/info', name: 'info', component: InfoView }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router