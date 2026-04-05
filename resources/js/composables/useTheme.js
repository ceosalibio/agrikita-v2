import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useThemeStore } from '../stores/theme.store'

export function useTheme() {
    const themeStore = useThemeStore()
    const { isDark } = storeToRefs(themeStore)

    const themeClass = computed(() => isDark.value ? 'theme-dark' : 'theme-light')

    return {
        isDark,
        themeClass,
        toggleTheme: themeStore.toggleTheme,
    }
}
