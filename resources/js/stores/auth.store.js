import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
export const useAuthStore = defineStore('auth', () => {
    const user = ref(null)
    const isAuthenticated = ref(false)
    const router = useRouter()

    const login = (userData) => {
        user.value = userData
        isAuthenticated.value = true
    }

    const logout = () => {
        console.log('Logging out user:', user.value)
        user.value = null
        isAuthenticated.value = false
        router.push('/login')
    }

    return {
        user,
        isAuthenticated,
        login,
        logout,
    }
}, {
    persist: true,
})