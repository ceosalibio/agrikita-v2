export const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'How It Works', to: '/how-it-works' },
    { label: 'Packages', to: '/packages' },
    { label: 'FAQs', to: '/faqs' },
    { label: 'Contact Us', to: '/contact' },
]

export const heroStats = [
    { value: '500+', label: 'Active Farmers' },
    { value: '3,000+', label: 'Livestock Managed' },
    { value: '98%', label: 'Satisfaction Rate' },
]

export const processSteps = [
    {
        number: 'Step 1',
        title: 'Apply Online',
        icon: 'file',
        description: 'Submit your application through our platform with your farming details.',
    },
    {
        number: 'Step 2',
        title: 'Application Review',
        icon: 'search',
        description: 'Our admin team reviews and verifies your application within 48 hours.',
    },
    {
        number: 'Step 3',
        title: 'Access Dashboard',
        icon: 'dashboard',
        description: 'Once approved, get access to your personalized farmer dashboard.',
    },
    {
        number: 'Step 4',
        title: 'Manage and Track',
        icon: 'chart',
        description: 'Manage livestock, track expenses, sales, and monitor growth progress.',
    },
    {
        number: 'Step 5',
        title: 'Earn Rewards',
        icon: 'trophy',
        description: 'Get rewarded based on your performance and criteria achievements.',
    },
]

// export const packagePlans = [
//     {
//         name: 'Starter Package',
//         animals: '1-2 pigs',
//         audience: 'Ideal for beginners',
//         popular: false,
//         accent: 'mint',
//         points: [
//             'Basic farm management tools',
//             'Expense and sales tracking',
//             'Monthly performance reports',
//             'Community support access',
//         ],
//         details: {
//             animalType: 'Native Pig or Fattener Pig',
//             costAndSetup: 'Low initial setup, starter-level feed and shelter requirements.',
//             rewards: 'Entry rewards based on weekly records and basic performance metrics.',
//         },
//     },
//     {
//         name: 'Growing Package',
//         animals: '3-4 pigs',
//         audience: 'For intermediate farmers',
//         popular: true,
//         accent: 'cream',
//         points: [
//             'Everything in Starter',
//             'Advanced analytics dashboard',
//             'Priority admin support',
//             'Quarterly reward eligibility',
//             'Livestock health monitoring',
//         ],
//         details: {
//             animalType: 'Fattener Pig or Pig Sow',
//             costAndSetup: 'Moderate setup with expanded pen space and scheduled health checks.',
//             rewards: 'Performance rewards based on growth, conversion rates, and consistency.',
//         },
//     },
//     {
//         name: 'Advanced Package',
//         animals: '5-10 pigs',
//         audience: 'For experienced farmers',
//         popular: false,
//         accent: 'lavender',
//         points: [
//             'Everything in Growing',
//             'Full livestock management suite',
//             'Sales optimization tools',
//             'Monthly reward eligibility',
//             'Dedicated account manager',
//             'Custom reporting',
//         ],
//         details: {
//             animalType: 'Pig Sow or Broiler Chicken',
//             costAndSetup: 'Higher capacity setup with performance automation and compliance checks.',
//             rewards: 'Top-tier rewards tied to output quality, sales, and operational efficiency.',
//         },
//     },
// ]

export const animalTypes = [
  {
    name: 'Pig Fattener',
    description: 'Young pigs raised and fattened for meat production through a structured feeding and growth program.',
    image: '/img/fattener.jpg',
  },
  {
    name: 'Native Pig',
    description: 'Indigenous pig breeds adapted to local conditions, known for hardiness and rich-flavored meat.',
    image: '/img/native-pig.jpg',
  },
  {
    name: 'Native Sow',
    description: 'Local breed female pigs used for breeding, valued for strong maternal instincts and adaptability.',
    image: '/img/native-sow.jpg',
  },
  {
    name: 'White Sow',
    description: 'Commercial breed female pigs prized for high productivity, large litter sizes, and fast growth.',
    image: '/img/white-sow.jpg',
  },
  {
    name: 'Broiler Chicken',
    description: 'Fast-growing chickens specifically bred for efficient meat production within short raising cycles.',
    image: '/img/broiler-chicken.jpg',
    comingSoon: true,
  },
  {
    name: 'RTL Chicken',
    description: 'Fast-growing chickens specifically bred for efficient meat production within short raising cycles.',
    image: '/img/rtl-chicken.jpg',
    comingSoon: true,
  },
]

export const faqs = [
    {
        question: 'How do I apply to become a farmer with Agrikita?',
        answer: 'Start by clicking "Apply as Farmer" and completing the online form with your farm details and a valid ID. Our team reviews applications promptly and will contact you with the next steps and a decision within 48 hours.',
    },
    {
        question: 'What animal types can I raise with Agrikita?',
        answer: 'We currently support Native Pig, Fattener Pig, Pig Sow, Native Sow, and Broiler Chicken. If you work with a different breed, contact our support team and we\'ll advise on suitability and any additional requirements.',
    },
    {
        question: 'How are rewards calculated?',
        answer: 'Rewards are awarded based on measurable performance — growth rates, consistent record-keeping, sales results, and adherence to best practices. We review records regularly and allocate rewards transparently; details are available in your dashboard or from support.',
    },
    {
        question: 'Is there a fee to join Agrikita?',
        answer: 'There is no single fixed fee — setup costs depend on the program and scale. For a precise quote, reach out to hello@agrikita.com or submit an application and our team will provide tailored pricing and guidance.',
    },
    {
        question: 'Can I change my program later?',
        answer: 'Yes. Farmers may request upgrades or downgrades via the dashboard or by contacting support. Approval depends on farm capacity, records, and timing — we\'ll guide you through the process.',
    },
]

export const adminModules = [
    'Dashboard Overview',
    'Animal Management',
    'Farmer Management',
    'Expenses Tracking',
    'Sales Monitoring',
    'Notifications',
    'Rewards Management',
    'User Management',
]

export const adminSidebarItems = [
    { key: 'overview', label: 'Overview', icon: 'overview', to: '/dashboard/admin' },
    { key: 'animals', label: 'Animals', icon: 'animals', to: '/dashboard/admin/animals' },
    { key: 'farmers', label: 'Farmers', icon: 'farmers', to: '/dashboard/admin/farmers' },
    { key: 'expenses', label: 'Expenses', icon: 'expenses', to: '/dashboard/admin/expenses' },
    { key: 'sales', label: 'Sales', icon: 'sales', to: '/dashboard/admin/sales' },
    { key: 'rewards', label: 'Rewards', icon: 'rewards', to: '/dashboard/admin/rewards' },
    { key: 'notifications', label: 'Applications', icon: 'applications', to: '/dashboard/admin/applications' },
    { key: 'users', label: 'Users', icon: 'users', to: '/dashboard/admin/users' },
]

export const adminOverviewStats = [
    { key: 'activeFarmers', label: 'Active Farmers', value: '0', icon: 'farmers' },
    { key: 'totalAnimals', label: 'Total Animals', value: '0', icon: 'animals' },
    { key: 'totalSales', label: 'Total Sales', value: 'P0', icon: 'sales' },
    { key: 'totalExpenses', label: 'Total Expenses', value: 'P0', icon: 'expenses' },
    { key: 'rewardsGiven', label: 'Rewards Given', value: '0', icon: 'rewards' },
    { key: 'pendingApplications', label: 'Pending Applications', value: '0', icon: 'applications' },
]

export const adminModuleCards = [
    {
        title: 'Animal Management',
        description: 'Register livestock, monitor health, and review capacity per farmer package.',
    },
    {
        title: 'Farmer Management',
        description: 'View farmer profiles, status history, and onboarding progress.',
    },
    {
        title: 'Expenses Tracking',
        description: 'Track feed, medicine, logistics, and operational cost entries.',
    },
    {
        title: 'Sales Monitoring',
        description: 'Review transactions, output value, and monthly performance trends.',
    },
    {
        title: 'Notifications',
        description: 'Receive alerts for applications, approvals, deadlines, and exceptions.',
    },
    {
        title: 'Rewards Management',
        description: 'Define criteria, evaluate records, and release rewards fairly.',
    },
    {
        title: 'User Management',
        description: 'Manage access roles, credentials, and account security controls.',
    },
]

export const farmerModules = [
    'Dashboard Overview',
    'Sales Tracking',
    'Expense Tracking',
    'Rewards Page',
]

export const farmerSidebarItems = [
    { key: 'overview', label: 'Overview', icon: 'overview', to: '/dashboard/farmer' },
    { key: 'sales', label: 'Sales', icon: 'sales', to: '/dashboard/farmer/sales' },
    { key: 'expenses', label: 'Expenses', icon: 'expenses', to: '/dashboard/farmer/expenses' },
    { key: 'rewards', label: 'Rewards', icon: 'rewards', to: '/dashboard/farmer/rewards' },
]

export const farmerOverviewStats = [
    { key: 'monthlySales', label: 'Monthly Sales', value: 'P0', icon: 'sales' },
    { key: 'monthlyExpenses', label: 'Monthly Expenses', value: 'P0', icon: 'expenses' },
    { key: 'rewardPoints', label: 'Reward Points', value: '0', icon: 'rewards' },
    { key: 'activeAnimals', label: 'Active Animals', value: '0', icon: 'animals' },
]

export const farmerSalesData = [
    { week: 'Week 1', value: 'P0', status: 'Pending' },
    { week: 'Week 2', value: 'P0', status: 'Pending' },
    { week: 'Week 3', value: 'P0', status: 'Pending' },
]

export const farmerExpenseData = [
    { item: 'Feed', amount: 'P0', note: 'No records yet' },
    { item: 'Medicine', amount: 'P0', note: 'No records yet' },
    { item: 'Utilities', amount: 'P0', note: 'No records yet' },
]

export const farmerRewardsData = [
    { period: 'Q1', points: '0', status: 'Not Eligible' },
    { period: 'Q2', points: '0', status: 'Not Eligible' },
]

export const contactInfo = {
    email: 'hello@agrikita.com',
    phone: '+63 912 345 6789',
    location: 'Philippines',
}
