'use client'

import { useState, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    q: 'What is The Book of Rose?',
    a: 'The Book of Rose is a philosophical and poetic work — a collection of insights, stories, poems, and diary entries that explore themes of love, silence, dreams, impermanence, and the heart. It is not a traditional book; it is an invitation to feel rather than to understand.',
  },
  {
    q: 'Is this book free to read?',
    a: 'Yes. The entire book is available here to read freely. If it resonates with you, you are welcome to leave a flower — a donation — to help this message reach those who need it most.',
  },
  {
    q: 'Who wrote The Book of Rose?',
    a: 'The book was written by Aryan Batra — not as an author, but as a rose that chose to bloom into words.',
  },
  {
    q: 'What does "Rose" symbolize?',
    a: 'The Rose is a metaphor for the heart — pure, vulnerable, beautiful in its impermanence. The Sparrow is the soul that seeks. The Diary is the raw truth of one who has seen too much to remain silent.',
  },
  {
    q: 'Can I share this with others?',
    a: 'Absolutely. The words are meant to wander. Share them freely, like petals carried by the wind.',
  },
  {
    q: 'How can I support the book?',
    a: 'If the words touched your heart, you can leave a flower below. Your support helps keep this sanctuary alive and accessible to all who need it.',
  },
]

function FAQItem({ q, a, isOpen, onClick }: { q: string; a: string; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border-b border-[#B66A8A]/10 last:border-b-0">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
      >
        <span
          className="text-sm md:text-base text-[#F5F5F5]/70 group-hover:text-[#F5F5F5] transition-colors duration-500 font-light"
          style={{ fontFamily: 'var(--font-title)' }}
        >
          {q}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 text-[#B66A8A]/40 text-lg"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p
              className="pb-5 text-sm text-[#A1A1AA]/50 leading-relaxed"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1])
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [30, 0, 0])

  return (
    <section ref={ref} className="bg-[#050505] border-t border-[#B66A8A]/5 px-8 md:px-12 py-24 md:py-32">
      <motion.div style={{ opacity, y }} className="max-w-2xl mx-auto">
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#A1A1AA]/40 block text-center mb-12">
          Questions & Answers
        </span>

        <div className="divide-y divide-[#B66A8A]/10">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              q={faq.q}
              a={faq.a}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
