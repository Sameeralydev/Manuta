import {
  Activity,
  BadgeDollarSign,
  Banknote,
  BarChart3,
  Blocks,
  Briefcase,
  Building2,
  Calculator,
  ChartNoAxesCombined,
  CircleDollarSign,
  ClipboardList,
  CreditCard,
  Factory,
  FileBarChart,
  FileSpreadsheet,
  FileText,
  Handshake,
  HeartPulse,
  LayoutDashboard,
  Package,
  Phone,
  Pill,
  Receipt,
  ScanLine,
  ShoppingBag,
  ShoppingBasket,
  Store,
  Truck,
  Users,
  Wallet,
} from 'lucide-react'

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Industries', to: '/industries' },
  { label: 'Partners', to: '/partners' },
  { label: 'Contact', to: '/contact' },
]

export const heroProofs = [
  'Fast setup for growing businesses',
  'Made for retailers, wholesalers, and service teams',
  'Designed for billing, stock, and business visibility',
]

export const trustMetrics = [
  {
    title: '10,000+ Businesses',
    value: 'Trusted Daily',
    description: 'Growing teams rely on Manuta for everyday billing and control.',
    icon: Building2,
    accent: 'bg-state-red text-brand-red',
  },
  {
    title: 'Fast Billing',
    value: '3-step flow',
    description: 'Create invoices quickly at the counter without slowing operations.',
    icon: ScanLine,
    accent: 'bg-state-blue text-action-blue',
  },
  {
    title: 'Real-Time Inventory',
    value: 'Stock clarity',
    description: 'Track available products, low stock items, and purchase needs.',
    icon: Package,
    accent: 'bg-state-green text-action-green',
  },
  {
    title: 'Multi-Branch Ready',
    value: 'Scale smoothly',
    description: 'Monitor users, branches, and performance from one software view.',
    icon: Blocks,
    accent: 'bg-state-orange text-action-orange',
  },
  {
    title: 'Reports & Insights',
    value: 'Smarter decisions',
    description: 'View business health through dashboards, summaries, and trends.',
    icon: BarChart3,
    accent: 'bg-state-blue text-action-blue',
  },
]

export const solutions = [
  {
    title: 'Billing Software',
    description: 'Speed up sales with practical billing tools built for daily business flow.',
    icon: Receipt,
  },
  {
    title: 'Invoicing Software',
    description: 'Create, print, and share professional invoices with less manual effort.',
    icon: FileText,
  },
  {
    title: 'Accounting Software',
    description: 'Keep income, expenses, and balances clear without scattered spreadsheets.',
    icon: Calculator,
  },
  {
    title: 'Inventory Management',
    description: 'Track stock movement, low inventory, and purchase requirements in real time.',
    icon: Package,
  },
  {
    title: 'POS Billing',
    description: 'Serve customers faster with a clean point-of-sale experience for counters.',
    icon: CreditCard,
  },
  {
    title: 'Expense Tracking',
    description: 'Record daily expenses and understand where money is moving across the business.',
    icon: Wallet,
  },
]

export const benefits = [
  {
    title: 'Save Time with Automation',
    description: 'Reduce repetitive work in billing, stock updates, and reporting.',
    icon: Activity,
  },
  {
    title: 'Reduce Manual Errors',
    description: 'Standardized entries and cleaner workflows help teams work with confidence.',
    icon: ClipboardList,
  },
  {
    title: 'Track Sales and Purchases Easily',
    description: 'Get visibility into what is selling, what is purchased, and what needs action.',
    icon: CircleDollarSign,
  },
  {
    title: 'Manage Inventory in Real Time',
    description: 'Know stock levels without waiting for end-of-day reconciliation.',
    icon: ShoppingBasket,
  },
  {
    title: 'Improve Cash Flow Visibility',
    description: 'Understand receivables, payments, and balances from one place.',
    icon: Banknote,
  },
  {
    title: 'Simplify Daily Operations',
    description: 'Bring sales, expenses, products, and parties into one practical workflow.',
    icon: Store,
  },
  {
    title: 'Control Users and Branches',
    description: 'Assign access to staff and keep branch-level performance organized.',
    icon: Users,
  },
  {
    title: 'Make Better Decisions Faster',
    description: 'Use reports and summaries to act on business trends with less guesswork.',
    icon: ChartNoAxesCombined,
  },
]

export const featureGrid = [
  {
    title: 'Tax-ready billing',
    description: 'Create cleaner invoices with practical tax fields and billing structure.',
    icon: BadgeDollarSign,
  },
  {
    title: 'Sales invoices',
    description: 'Generate sales bills quickly for daily retail and wholesale transactions.',
    icon: FileText,
  },
  {
    title: 'Purchase entries',
    description: 'Record purchases and maintain better stock and supplier visibility.',
    icon: Truck,
  },
  {
    title: 'Expense recording',
    description: 'Track recurring and one-time expenses without separate tools.',
    icon: Wallet,
  },
  {
    title: 'Inventory alerts',
    description: 'Get attention on low stock and fast-moving items before they affect sales.',
    icon: Package,
  },
  {
    title: 'Cash & bank tracking',
    description: 'Monitor cash in hand and bank activity with organized records.',
    icon: Banknote,
  },
  {
    title: 'Party management',
    description: 'Maintain customer, vendor, and ledger details in one place.',
    icon: Users,
  },
  {
    title: 'Reports & analytics',
    description: 'Understand performance with useful summaries, trends, and comparisons.',
    icon: FileBarChart,
  },
  {
    title: 'Multi-user roles',
    description: 'Control access for owners, accountants, cashiers, and branch teams.',
    icon: Users,
  },
  {
    title: 'Branch management',
    description: 'Keep branch data connected while maintaining local operational clarity.',
    icon: Building2,
  },
  {
    title: 'Print & share invoices',
    description: 'Deliver invoices through print or digital channels based on your workflow.',
    icon: FileSpreadsheet,
  },
  {
    title: 'Business dashboard',
    description: 'Review sales, stock, receivables, and activity from one practical dashboard.',
    icon: LayoutDashboard,
  },
]

export const industries = [
  { title: 'Retail Stores', description: 'Sell faster, manage stock better, and keep customer billing smooth.', icon: ShoppingBag },
  { title: 'Supermarkets', description: 'Handle high-volume billing, product control, and operational visibility.', icon: ShoppingBasket },
  { title: 'Pharmacies', description: 'Organize medicines, billing, stock movement, and purchase follow-up.', icon: Pill },
  { title: 'Wholesalers', description: 'Track large orders, party ledgers, and inventory turnover with clarity.', icon: Factory },
  { title: 'Service Businesses', description: 'Manage service invoices, cash flow, and recurring expense tracking.', icon: Briefcase },
  { title: 'Freelancers', description: 'Create polished invoices and stay on top of business finances simply.', icon: Wallet },
  { title: 'Restaurants', description: 'Support fast billing, inventory consumption, and daily performance reviews.', icon: Store },
  { title: 'Startups', description: 'Build financial discipline early with billing, reporting, and operational control.', icon: Activity },
  { title: 'Multi-branch Businesses', description: 'Manage performance, users, and stock visibility across multiple locations.', icon: Building2 },
]

export const howItWorks = [
  { title: 'Set up your business', description: 'Add your company profile, billing preferences, branches, and team members.' },
  { title: 'Add products and parties', description: 'Create product lists, customer records, suppliers, and opening balances.' },
  { title: 'Start billing and tracking', description: 'Create invoices, record purchases, track expenses, and monitor stock movement.' },
  { title: 'View reports and grow', description: 'Review dashboards, identify trends, and make stronger business decisions.' },
]

export const testimonials = [
  {
    quote:
      'Manuta helped us move from manual billing to a much faster process. We now track stock and sales without juggling multiple tools.',
    name: 'Rizwan Ahmed',
    role: 'Owner',
    business: 'Retail Store',
  },
  {
    quote:
      'The pharmacy team needed billing, inventory, and purchase tracking in one place. Manuta made daily operations far more organized.',
    name: 'Sana Iqbal',
    role: 'Director',
    business: 'Community Pharmacy',
  },
  {
    quote:
      'We handle many suppliers and repeat orders. Manuta gives us cleaner control over invoices, stock levels, and customer balances.',
    name: 'Usman Tariq',
    role: 'Managing Partner',
    business: 'Wholesale Distribution',
  },
]

export const pricingPlans = [
  {
    name: 'Starter',
    price: 'PKR 2,999',
    period: '/month',
    description: 'For single-store businesses starting with digital billing and stock control.',
    features: ['Billing and invoicing', 'Basic inventory management', 'Expense tracking', 'Sales and purchase records', 'Email support'],
    cta: 'Start Free',
  },
  {
    name: 'Business',
    price: 'PKR 5,999',
    period: '/month',
    description: 'For growing businesses that need better control, users, and richer insights.',
    features: ['Everything in Starter', 'Advanced reports', 'Cash and bank tracking', 'Multi-user access', 'Priority onboarding support'],
    cta: 'Choose Business',
    featured: true,
  },
  {
    name: 'Premium',
    price: 'PKR 9,999',
    period: '/month',
    description: 'For multi-branch companies that need operational visibility across locations.',
    features: ['Everything in Business', 'Branch management', 'Custom implementation guidance', 'Dedicated account support', 'Advanced controls and approvals'],
    cta: 'Talk to Sales',
  },
]

export const faqs = [
  { question: 'What is Manuta?', answer: 'Manuta is business software built to help companies manage billing, invoicing, accounting support, inventory, expenses, and reporting from one platform.' },
  { question: 'Who can use Manuta?', answer: 'Manuta is designed for small businesses, retailers, wholesalers, pharmacies, service businesses, freelancers, startups, and multi-branch operations.' },
  { question: 'Can I manage billing and inventory together?', answer: 'Yes. Manuta is built to connect billing and stock movement so teams can sell confidently while keeping inventory visibility up to date.' },
  { question: 'Is Manuta suitable for multiple branches?', answer: 'Yes. Higher plans support branch-level operations, user access, and centralized visibility for growing businesses.' },
  { question: 'Can I track expenses and purchases?', answer: 'Yes. You can record purchases, monitor expenses, and review cash flow alongside your sales activity.' },
  { question: 'Is there a free trial?', answer: 'Yes. Businesses can start with a guided trial to explore the platform before choosing a plan.' },
  { question: 'Can I use Manuta on desktop and mobile?', answer: 'Manuta is built for modern business access across devices, making it easier to stay connected to your operations.' },
  { question: 'Does it help with reports?', answer: 'Yes. Manuta provides dashboards, summaries, and performance reports to support smarter day-to-day and long-term decisions.' },
]

export const partnerBenefits = [
  { title: 'Recurring revenue opportunity', description: 'Build a stable income stream through software subscriptions and renewals.', icon: Handshake },
  { title: 'Sales and onboarding support', description: 'Work with ready materials, demos, and guidance to close deals faster.', icon: Users },
  { title: 'Business-focused product fit', description: 'Offer practical software that solves real SME billing and stock challenges.', icon: Store },
  { title: 'Scalable reseller growth', description: 'Expand into new industries, cities, and multi-branch business segments.', icon: BarChart3 },
]

export const partnerSteps = [
  'Apply with your business details and market focus.',
  'Connect with the Manuta team for onboarding and product enablement.',
  'Start pitching, demoing, and supporting businesses in your network.',
  'Grow recurring revenue with renewals, upgrades, and referrals.',
]

export const comparisonRows = [
  { label: 'Billing & invoicing', values: ['Included', 'Included', 'Included'] },
  { label: 'Inventory tracking', values: ['Basic', 'Advanced', 'Advanced'] },
  { label: 'Reports & analytics', values: ['Basic', 'Advanced', 'Advanced'] },
  { label: 'Multi-user access', values: ['-', 'Included', 'Included'] },
  { label: 'Branch management', values: ['-', '-', 'Included'] },
  { label: 'Support level', values: ['Email', 'Priority', 'Dedicated'] },
]

export const contactCards = [
  { title: 'Sales support', description: 'Talk to our team about pricing, demos, and solution fit.', value: 'sales@manuta.com', icon: Handshake },
  { title: 'Customer support', description: 'Get help with onboarding, setup, and account assistance.', value: 'support@manuta.com', icon: HeartPulse },
  { title: 'Call us', description: 'Speak with a product specialist for faster guidance.', value: '+92 300 1234567', icon: Phone },
]

export const officeLocations = [
  'Karachi office: Business District, Shahrah-e-Faisal',
  'Lahore office: Gulberg commercial area',
  'Remote onboarding available across Pakistan and beyond',
]
