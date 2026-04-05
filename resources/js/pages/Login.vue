<template>
  <SiteLayout>
    <section class="section section--muted">
      <div class="container auth-page">
        <SectionHeading
          eyebrow="Access"
          title="Login"
          subtitle="Sign in to continue to your Agrikita dashboard."
        />

        <form class="panel auth-form" @submit.prevent="login">
          <div class="auth-helper">
            <p><strong>Owner:</strong> owner@agrikita.com / owner123</p>
            <p><strong>Farmer:</strong> farmer@agrikita.com / farmer123</p>
          </div>

          <input v-model="email" type="email" placeholder="Email" autocomplete="username" />
          <input v-model="password" type="password" placeholder="Password" autocomplete="current-password" />

          <p v-if="error" class="auth-error">{{ error }}</p>

          <PrimaryButton type="submit">Login</PrimaryButton>
        </form>
      </div>
    </section>
  </SiteLayout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import SiteLayout from '../components/layout/SiteLayout.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import PrimaryButton from '../components/ui/PrimaryButton.vue'

const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')

const staticAccounts = [
  {
    email: 'owner@agrikita.com',
    password: 'owner123',
    role: 'owner',
    redirectTo: '/dashboard/admin',
  },
  {
    email: 'farmer@agrikita.com',
    password: 'farmer123',
    role: 'farmer',
    redirectTo: '/dashboard/farmer',
  },
]

const login = () => {
  error.value = ''
    console.log('Attempting login with:', email.value, password.value)
  const match = staticAccounts.find((account) => {
    return account.email === email.value.trim().toLowerCase() && account.password === password.value
  })

  if (!match) {
    error.value = 'Invalid credentials. Use one of the static accounts shown below.'
    return
  }

  localStorage.setItem(
    'agrikitaAuth',
    JSON.stringify({
      role: match.role,
      email: match.email,
    }),
  )

  router.push(match.redirectTo)
}
</script>
