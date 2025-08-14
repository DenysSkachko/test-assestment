import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type Menu = {
  title: string
  href?: string
  icon?: string
  submenu?: Menu[]
}

const menu: Menu[] = [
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
  { title: 'Any', href: '/any', icon: '/book.svg' },
  { title: 'New', href: '/new', icon: '/book.svg' },
]

const SidebarMenu = () => {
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

  const submenuVariants = {
    hidden: { height: 0, opacity: 0 },
    visible: { height: 'auto', opacity: 1 },
    exit: { height: 0, opacity: 0 },
  }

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
            <ul className="flex flex-col gap-2">
              {menu.map(item => (
                <li key={item.title}>
                  {item.submenu ? (
                    <button
                      className="cursor-pointer flex gap-4 items-center w-full text-left text-lg font-semibold pl-3 pr-3 py-2 rounded-xl hover:bg-white hover:text-blue-500 transition-all duration-300"
                      onClick={() => toggleSubmenu(item.title)}
                    >
                      {item.icon && <img src={item.icon} alt="" className="w-6 h-6" />}
                      <span>{item.title}</span>
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      className="flex gap-4 items-center text-lg font-semibold pl-3 pr-3 py-2 rounded-xl hover:bg-white hover:text-blue-500 transition-all duration-300"
                    >
                      {item.icon && <img src={item.icon} alt="" className="w-6 h-6" />}
                      <span>{item.title}</span>
                    </a>
                  )}

                  <AnimatePresence>
                    {item.submenu && openSubmenu[item.title] && (
                      <motion.ul
                        className="flex flex-col ml-6"
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={submenuVariants}
                        transition={{ duration: 0.3 }}
                      >
                        {item.submenu.map(sub => (
                          <li key={sub.title}>
                            {sub.submenu ? (
                              <>
                                <button
                                  className="cursor-pointer flex gap-4 items-center w-full text-left text-base font-medium pl-3 pr-3 py-2 rounded-xl hover:bg-white hover:text-blue-500 transition-all duration-300"
                                  onClick={() => toggleSubmenu(sub.title)}
                                >
                                  {sub.icon && <img src={sub.icon} alt="" className="w-5 h-5" />}
                                  <span>{sub.title}</span>
                                </button>

                                <AnimatePresence>
                                  {sub.submenu && openSubmenu[sub.title] && (
                                    <motion.ul
                                      className="flex flex-col ml-6"
                                      initial="hidden"
                                      animate="visible"
                                      exit="exit"
                                      variants={submenuVariants}
                                      transition={{ duration: 0.3 }}
                                    >
                                      {sub.submenu.map(inner => (
                                        <li key={inner.title}>
                                          <a
                                            href={inner.href}
                                            className="flex gap-4 items-center text-sm font-normal pl-3 pr-3 py-2 rounded-xl hover:bg-white hover:text-blue-500 transition-all duration-300"
                                          >
                                            {inner.icon && (
                                              <img src={inner.icon} alt="" className="w-4 h-4" />
                                            )}
                                            <span>{inner.title}</span>
                                          </a>
                                        </li>
                                      ))}
                                    </motion.ul>
                                  )}
                                </AnimatePresence>
                              </>
                            ) : (
                              <a
                                href={sub.href}
                                className="flex gap-4 items-center text-base font-medium pl-3 pr-3 py-2 rounded-xl hover:bg-white hover:text-blue-500 transition-all duration-300"
                              >
                                {sub.icon && <img src={sub.icon} alt="" className="w-5 h-5" />}
                                <span>{sub.title}</span>
                              </a>
                            )}
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default SidebarMenu
