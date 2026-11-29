'use client'

import React, { useState } from 'react'
import { Input } from '@/components/ui/input'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'
import { IMAGE_GROUPS } from '@/lib/admin-images'

interface ImagePickerProps {
  value: string
  onChange: (value: string) => void
  /** Highlight color for the selected thumbnail border (hex). */
  accent?: string
}

/**
 * Reusable image picker for the admin panel:
 * - manual URL/path input (kept)
 * - a group dropdown (City Photos, Heritage, News, Officials, ...)
 * - thumbnail grid of every image that exists in /public
 */
export function ImagePicker({ value, onChange, accent = '#0d4a28' }: ImagePickerProps) {
  const [group, setGroup] = useState<string>('__all__')

  const groups = [
    { label: 'All Images', value: '__all__' },
    ...IMAGE_GROUPS.map(g => ({ label: g.label, value: g.label })),
  ]

  const visibleGroups =
    group === '__all__' ? IMAGE_GROUPS : IMAGE_GROUPS.filter(g => g.label === group)

  return (
    <div className="space-y-2">
      {value && (
        <img
          src={value}
          alt="preview"
          className="h-16 rounded-lg object-cover border"
          onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
        />
      )}
      <Input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="/image-name.png or https://…"
        className="text-sm"
      />
      <div className="flex items-center gap-2">
        <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider shrink-0">
          Quick select
        </span>
        <Select value={group} onValueChange={setGroup}>
          <SelectTrigger className="h-7 text-xs w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {groups.map(g => (
              <SelectItem key={g.value} value={g.value} className="text-xs">
                {g.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="max-h-64 overflow-y-auto space-y-3 pr-1">
        {visibleGroups.map(g => (
          <div key={g.label}>
            <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mb-1">
              {g.label}
            </p>
            <div className="flex flex-wrap gap-1">
              {g.images.map(img => (
                <button
                  key={img}
                  type="button"
                  onClick={() => onChange(img)}
                  title={img}
                  className={`w-10 h-10 rounded overflow-hidden border-2 transition-all flex-shrink-0 ${
                    value === img ? 'scale-110 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                  style={value === img ? { borderColor: accent } : undefined}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                    onError={e => { (e.currentTarget as HTMLImageElement).style.opacity = '0' }}
                  />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
