'use client'

import React from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'

interface AnimateInProps extends HTMLMotionProps<'div'> {
  delay?: number
}

const AnimateIn = ({ children, delay = 0, ...props }: AnimateInProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default AnimateIn
