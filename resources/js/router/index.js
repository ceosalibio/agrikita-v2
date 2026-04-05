import { createRouter, createWebHistory } from 'vue-router'

import Home from '../pages/Home.vue'
import HowItWorks from '../pages/HowItWorks.vue'
import Packages from '../pages/Packages.vue'
import Faqs from '../pages/Faqs.vue'
import Contact from '../pages/Contact.vue'
import Terms from '../pages/Terms.vue'
import Login from '../pages/Login.vue'
import ApplyFarmer from '../pages/ApplyFarmer.vue'
import AdminDashboard from '../pages/dashboards/AdminDashboard.vue'
import FarmerDashboard from '../pages/dashboards/FarmerDashboard.vue'
import NotFound from '../pages/NotFound.vue'

// Admin Module Pages
import AdminOverview from '../pages/dashboards/admin/Overview.vue'
import AnimalManagement from '../pages/dashboards/admin/AnimalManagement.vue'
import FarmerManagement from '../pages/dashboards/admin/FarmerManagement.vue'
import ExpensesTracking from '../pages/dashboards/admin/ExpensesTracking.vue'
import SalesMonitoring from '../pages/dashboards/admin/SalesMonitoring.vue'
import RewardsManagement from '../pages/dashboards/admin/RewardsManagement.vue'
import Applications from '../pages/dashboards/admin/Applications.vue'
import UserManagement from '../pages/dashboards/admin/UserManagement.vue'

// Farmer Module Pages
import FarmerOverview from '../pages/dashboards/farmer/Overview.vue'
import SalesTracking from '../pages/dashboards/farmer/SalesTracking.vue'
import ExpenseTracking from '../pages/dashboards/farmer/ExpenseTracking.vue'
import Rewards from '../pages/dashboards/farmer/Rewards.vue'

const routes = [
    { path: '/', component: Home },
    { path: '/how-it-works', component: HowItWorks },
    { path: '/packages', component: Packages },
    { path: '/faqs', component: Faqs },
    { path: '/contact', component: Contact },
    { path: '/terms', component: Terms },
    { path: '/login', component: Login },
    { path: '/apply', component: ApplyFarmer },
    {
        path: '/dashboard/admin',
        component: AdminDashboard,
        children: [
            { path: '', component: AdminOverview },
            { path: 'animals', component: AnimalManagement },
            { path: 'farmers', component: FarmerManagement },
            { path: 'expenses', component: ExpensesTracking },
            { path: 'sales', component: SalesMonitoring },
            { path: 'rewards', component: RewardsManagement },
            { path: 'applications', component: Applications },
            { path: 'users', component: UserManagement },
        ],
    },
    {
        path: '/dashboard/farmer',
        component: FarmerDashboard,
        children: [
            { path: '', component: FarmerOverview },
            { path: 'sales', component: SalesTracking },
            { path: 'expenses', component: ExpenseTracking },
            { path: 'rewards', component: Rewards },
        ],
    },
    { path: '/:pathMatch(.*)*', component: NotFound },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router