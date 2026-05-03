'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogOverlay } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useWebsiteStore } from '@/lib/store/websiteStore'
import { CATEGORIES, type Category } from '@/lib/data/websites'
import { toast } from 'sonner'


const formSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  url: z.string().min(1, 'URL is required').regex(/^https:\/\/.+/, 'URL must start with https://'),
  category: z.enum(['Dev', 'Monitoring', 'Tools', 'Infrastructure', 'Communication', 'Productivity', 'Design', 'CI/CD']),
})

type FormData = z.infer<typeof formSchema>

interface AddEditModalProps {
  isOpen: boolean
  onClose: () => void
  editingWebsite?: any
}

export function AddEditModal({ isOpen, onClose, editingWebsite }: AddEditModalProps) {
  const [logoPreview, setLogoPreview] = useState('')
  const addWebsite = useWebsiteStore((state) => state.addWebsite)
  const updateWebsite = useWebsiteStore((state) => state.updateWebsite)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: editingWebsite?.name || '',
      url: editingWebsite?.url || '',
      category: editingWebsite?.category || 'Dev',
    },
  })

  const watchedUrl = watch('url')

  useEffect(() => {
    if (watchedUrl) {
      const domain = watchedUrl.replace(/^https?:\/\//, '').split('/')[0]
      setLogoPreview(`https://www.google.com/s2/favicons?domain=${domain}&sz=64`)
    } else {
      setLogoPreview('')
    }
  }, [watchedUrl])

  useEffect(() => {
    if (isOpen) {
      reset({
        name: editingWebsite?.name || '',
        url: editingWebsite?.url || '',
        category: editingWebsite?.category || 'Dev',
      })
    } else {
      reset()
    }
  }, [isOpen, editingWebsite, reset])

  const onSubmit = async (data: FormData) => {
    try {
      const domain = data.url.replace(/^https?:\/\//, '').split('/')[0]
      const logoUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`

      if (editingWebsite) {
        updateWebsite(editingWebsite.id, {
          name: data.name,
          url: data.url,
          category: data.category,
          logoUrl,
        })
        toast.success('Website updated successfully')
      } else {
        addWebsite({
          name: data.name,
          url: data.url,
          category: data.category,
          logoUrl,
        })
        toast.success('Website added successfully')
      }
      onClose()
    } catch (error) {
      toast.error('Something went wrong')
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogOverlay className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" />
      <DialogContent className="sm:max-w-md z-50">
        <DialogHeader>
          <DialogTitle>{editingWebsite ? 'Edit Website' : 'Add Website'}</DialogTitle>
          <DialogDescription>
            {editingWebsite ? 'Update the website details' : 'Add a new website to the dashboard'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" {...register('name')} />
            {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="url">URL</Label>
            <Input id="url" {...register('url')} placeholder="https://example.com" />
            {errors.url && <p className="text-sm text-red-500">{errors.url.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select
              value={watch('category')}
              onValueChange={(value) => setValue('category', value as Category)}
            >
              <SelectTrigger id="category">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.slice(1).map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category && <p className="text-sm text-red-500">{errors.category.message}</p>}
          </div>

          {logoPreview && (
            <div className="space-y-2">
              <Label>Logo Preview</Label>
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <img
                  src={logoPreview}
                  alt="Logo preview"
                  className="w-10 h-10 rounded"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                  }}
                />
                <span className="text-sm text-muted-foreground">{watchedUrl}</span>
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="flex-1">
              {isSubmitting ? 'Saving...' : editingWebsite ? 'Update' : 'Add'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
