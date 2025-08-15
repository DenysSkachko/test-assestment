import { motion, AnimatePresence } from 'framer-motion'

export type ToastType = 'success' | 'error' | 'info'

export interface ToastItem {
  id: number
  text: string
  type?: ToastType
}

export type ToastProps = {
  toasts: ToastItem[]
  onRemove: (id: number) => void
}

const Toast: React.FC<ToastProps> = ({ toasts, onRemove }) => {
  return (
    <div className="fixed bottom-5 right-5 flex flex-col gap-4 z-30">
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.3 }}
            className={`min-w-[200px] px-6 py-4 rounded-xl shadow-lg text-white flex justify-between items-center
              ${toast.type === 'success' ? 'bg-green-400' : ''}
              ${toast.type === 'error' ? 'bg-red-400' : ''}
              ${toast.type === 'info' ? 'bg-blue-500' : ''}
            `}
          >
            <span>{toast.text}</span>
            <button onClick={() => onRemove(toast.id)} className="ml-3 cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default Toast