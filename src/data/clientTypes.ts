import { Building2, Briefcase, Users, Hammer, Home, Globe, type LucideIcon } from 'lucide-react'

export interface ClientType {
  id: string
  title: string
  icon: LucideIcon
  description: string
}

export const clientTypes: ClientType[] = [
  {
    id: 'ltd-companies',
    title: 'Limited companies',
    icon: Building2,
    description:
      'Year-end accounts, Corporation Tax, payroll for directors and advice on the most tax-efficient way to pay yourself.',
  },
  {
    id: 'self-employment',
    title: 'Sole traders',
    icon: Briefcase,
    description:
      'Your Self Assessment return, allowable expenses and Making Tax Digital, so you pay the right tax and nothing more.',
  },
  {
    id: 'partnerships',
    title: 'Partnerships',
    icon: Users,
    description:
      'Partnership returns, each partner’s Self Assessment and clear advice on how to share profits.',
  },
  {
    id: 'contractors',
    title: 'Contractors',
    icon: Hammer,
    description:
      'IR35 checks, limited company or umbrella advice and accounts that keep up with your contracts.',
  },
  {
    id: 'landlords',
    title: 'Landlords',
    icon: Home,
    description:
      'Rental income returns, allowable costs, mortgage interest relief and advice when you buy or sell property.',
  },
  {
    id: 'non-residents',
    title: 'Non-residents',
    icon: Globe,
    description:
      'UK tax returns for people living abroad, including UK rental income, the Non-Resident Landlord Scheme and double taxation relief.',
  },
]
