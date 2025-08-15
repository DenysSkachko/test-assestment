import type { Meta, StoryObj } from '@storybook/react'
import SidebarMenu, { type Menu } from './SidebarMenu'
import '../index.css'

const meta: Meta<typeof SidebarMenu> = {
  title: 'Components/SidebarMenu',
  component: SidebarMenu,
}

export default meta
type Story = StoryObj<typeof SidebarMenu>

const menuData: Menu[] = [
  { title: 'Home', href: '/', icon: '/book.svg' },
  {
    title: 'About',
    icon: '/book.svg',
    submenu: [
      { title: 'Team', href: '/team' },
      {
        title: 'Company',
        submenu: [
          { title: 'History', href: '/company/history' },
          { title: 'Vision', href: '/company/vision' },
        ],
      },
    ],
  },
  { title: 'Services', href: '/services', icon: '/book.svg' },
  { title: 'Services', href: '/services', icon: '/book.svg' },
  { title: 'Services', href: '/services', icon: '/book.svg' },
]

export const Default: Story = {
  args: {
    menu: menuData,
  },
}
