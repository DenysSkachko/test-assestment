import type { Meta, StoryObj } from '@storybook/react'
import Input from './Input'
import '../index.css'

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
}

export default meta
type Story = StoryObj<typeof Input>

export const Default: Story = {
  args: {
    placeholder: 'Enter text',
    type: 'text',
  },
}

export const Password: Story = {
  args: {
    placeholder: 'Enter password',
    type: 'password',
  },
}

export const Number: Story = {
  args: {
    placeholder: 'Enter number',
    type: 'number',
  },
}

export const ClearableText: Story = {
  args: {
    placeholder: 'Clearable text',
    type: 'text',
    clearable: true,
  },
}
