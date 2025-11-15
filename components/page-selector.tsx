'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { PageItem } from './page-item'
import { Separator } from './ui/separator'

const PAGES = [
  { id: 1, name: 'Page 1' },
  { id: 2, name: 'Page 2' },
  { id: 3, name: 'Page 3' },
  { id: 4, name: 'Page 4' },
]

export function PageSelector() {
  const [selectedPages, setSelectedPages] = useState<number[]>([])

  const isAllSelected = selectedPages.length === PAGES.length
  const isSomeSelected = selectedPages.length > 0 && selectedPages.length < PAGES.length

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedPages(PAGES.map(p => p.id))
    } else {
      setSelectedPages([])
    }
  }

  const handleSelectPage = (pageId: number, checked: boolean) => {
    if (checked) {
      setSelectedPages([...selectedPages, pageId])
    } else {
      setSelectedPages(selectedPages.filter(id => id !== pageId))
    }
  }

  const handleDone = () => {
    console.log('Selected pages:', selectedPages)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-[370px] gap-0 rounded-[6px] p-2.5 shadow-lg border-gray-100">
        {/* All Pages Header */}
        <PageItem
          label="All pages"
          checked={isAllSelected}
          onChange={handleSelectAll}
        />
        {/* Separator between All Pages and Individual Pages */}
        <div className='w-full px-3'>
          <Separator className="my-2.5" />
        </div>

        {/* Individual Pages */}
        <div className="space-y-1">
          {PAGES.map(page => (
            <PageItem
              key={page.id}
              label={page.name}
              checked={selectedPages.includes(page.id)}
              onChange={(checked) => handleSelectPage(page.id, checked)}
            />
          ))}
        </div>
        {/* Separator between Individual Pages and Done Button */}
        <div className='w-full px-3'>
          <Separator className="my-2.5" />
        </div>
        {/* Done Button */}
        <Button
          onClick={handleDone}
          className="max-w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-base font-medium m-2.5"
        >
          Done
        </Button>
      </Card>
    </div>
  )
}
