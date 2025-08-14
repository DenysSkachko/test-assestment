import Input from './Input'
import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof Input> = {
  title: 'Form/Input',
  component: Input,
}

export default meta
type Story = StoryObj<typeof Input>

export const Default: Story = {
  name: 'Default',
  render: () => <Input placeholder="Enter text" />,
}

export const Password: Story = {
  name: 'Password',
  render: () => <Input type="password" placeholder="Enter password" />,
}

export const Number: Story = {
  name: 'Number',
  render: () => <Input type="number" placeholder="Enter number" />,
}

export const ClearableText: Story = {
  name: 'Clearable Text',
  render: () => <Input placeholder="Clearable text" clearable />,
}
