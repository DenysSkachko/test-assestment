import { useState, useCallback } from 'react'
import Toast from '../components/Toast'
import type { ToastType } from '../components/Toast'
import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta = {
  title: 'Components/Toast',
  component: Toast,
}

export default meta
type Story = StoryObj<typeof Toast>

export const Default: Story = {
  name: 'Toast',
  render: () => {
    const [toasts, setToasts] = useState<{ id: number; text: string; type?: ToastType }[]>([])

    const addToast = useCallback((text: string, type: ToastType = 'info') => {
      const id = Date.now()
      setToasts(prev => [...prev, { id, text, type }])
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id))
      }, 3000)
    }, [])

    const removeToast = useCallback((id: number) => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, [])

    return (
      <div className="p-5">
        <div className="flex gap-3 mb-5">
          <button
            onClick={() => addToast('Success!', 'success')}
            className="bg-green-400 px-4 py-2 rounded text-white"
          >
            Success
          </button>
          <button
            onClick={() => addToast('Error!', 'error')}
            className="bg-red-400 px-4 py-2 rounded text-white"
          >
            Error
          </button>
          <button
            onClick={() => addToast('Info!', 'info')}
            className="bg-blue-500 px-4 py-2 rounded text-white"
          >
            Info
          </button>
        </div>

        <Toast toasts={toasts} onRemove={removeToast} />
      </div>
    )
  },
}
