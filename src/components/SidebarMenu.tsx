import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export type Menu = {
  title: string
  href?: string
  icon?: string
  submenu?: Menu[]
}

export interface SidebarMenuProps {
  menu: Menu[]
}

const SidebarMenu: React.FC<SidebarMenuProps> = ({ menu }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [openSubmenu, setOpenSubmenu] = useState<{ [key: string]: boolean }>({})

  const toggleSubmenu = (title: string) => {
    setOpenSubmenu(prev => ({ ...prev, [title]: !prev[title] }))
  }

  const slideVariants = {
    hidden: { x: '100%' },
    visible: { x: 0 },
    exit: { x: '100%' },
  }

  const renderMenu = (items: Menu[], level = 0) => (
    <ul className={`flex flex-col ${level > 0 ? 'ml-6' : 'gap-2'}`}>
      {items.map(item => (
        <li key={item.title}>
          {item.submenu ? (
            <>
              <button
                className={`cursor-pointer flex gap-4 items-center w-full text-left text-${level === 0 ? 'lg font-semibold' : level === 1 ? 'base font-medium' : 'sm font-normal'} pl-3 pr-3 py-2 rounded-xl hover:bg-white hover:text-blue-500 transition-all duration-300`}
                onClick={() => toggleSubmenu(item.title)}
              >
                {item.icon && <img src={item.icon} alt="" className={`w-${level === 0 ? '6' : level === 1 ? '5' : '4'} h-${level === 0 ? '6' : level === 1 ? '5' : '4'}`} />}
                <span>{item.title}</span>
              </button>

              <AnimatePresence>
                {openSubmenu[item.title] && renderMenu(item.submenu, level + 1)}
              </AnimatePresence>
            </>
          ) : (
            <a
              href={item.href}
              className={`flex gap-4 items-center text-${level === 0 ? 'lg font-semibold' : level === 1 ? 'base font-medium' : 'sm font-normal'} pl-3 pr-3 py-2 rounded-xl hover:bg-white hover:text-blue-500 transition-all duration-300`}
            >
              {item.icon && <img src={item.icon} alt="" className={`w-${level === 0 ? '6' : level === 1 ? '5' : '4'} h-${level === 0 ? '6' : level === 1 ? '5' : '4'}`} />}
              <span>{item.title}</span>
            </a>
          )}
        </li>
      ))}
    </ul>
  )

  return (
    <>
      <button
        className="fixed top-5 right-5 z-30 p-2 bg-blue-500 rounded shadow cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-10 h-10"
        >
          <path d="M4 12h16" />
          <path d="M4 18h16" />
          <path d="M4 6h16" />
        </svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed top-0 right-0 h-full z-30 bg-blue-500 text-white flex flex-col py-5 pl-2 gap-10 w-60 overflow-y-auto"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={slideVariants}
            transition={{ duration: 0.3 }}
          >
            <a href="/" className="text-2xl text-white self-center uppercase">
              Logo
            </a>
            {renderMenu(menu)}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default SidebarMenu
