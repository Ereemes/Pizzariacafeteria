'use client'

import { useRef, useEffect } from 'react'
import { categories, MenuCategory } from '@/lib/data/menu'
import { cn } from '@/lib/utils/cn'

interface CategoryFilterProps {
  active: string
  onChange: (id: string) => void
  items?: readonly MenuCategory[]
}

export default function CategoryFilter({ active, onChange, items = categories }: CategoryFilterProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const activeEl = scrollRef.current?.querySelector('[data-active="true"]') as HTMLElement
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  }, [active])

  return (
    <div className="sticky top-16 md:top-20 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div
        ref={scrollRef}
        className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-hide container-custom"
      >
        {items.map((cat) => (
          <button
            key={cat.id}
            data-active={active === cat.id}
            onClick={() => onChange(cat.id)}
            className={cn(
              'flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap',
              active === cat.id
                ? 'bg-encanto-green text-encanto-cream shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-encanto-green/10 hover:text-encanto-green'
            )}
          >
            <span>{cat.emoji}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
