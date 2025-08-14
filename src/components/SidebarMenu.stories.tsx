import type { Meta, StoryObj } from '@storybook/react'
import SidebarMenu from './SidebarMenu'
import '../index.css'

const meta: Meta<typeof SidebarMenu> = {
  title: 'Components/SidebarMenu',
  component: SidebarMenu,
}

export default meta
type Story = StoryObj<typeof SidebarMenu>

export const Default: Story = {}
