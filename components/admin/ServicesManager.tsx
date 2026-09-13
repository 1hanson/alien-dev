"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Pencil, Plus, Sparkles, Trash2 } from "lucide-react"
import { toast } from "sonner"

import { Field, SubmitButton, TagInput, ToggleRow } from "@/components/admin/form"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { IconByName } from "@/components/icons"
import { createService, deleteService, updateService } from "@/lib/admin-actions"
import type { Service } from "@/data/types"
import { cn } from "@/lib/utils"

const ICON_OPTIONS = [
  "code",
  "sparkles",
  "message-square",
  "palette",
  "video",
  "smartphone",
  "image",
  "pen-tool",
  "package",
]

function ServiceEditor({
  service,
  onClose,
}: {
  service: Service | null
  onClose: () => void
}) {
  const [title, setTitle] = useState(service?.title ?? "")
  const [description, setDescription] = useState(service?.description ?? "")
  const [icon, setIcon] = useState(service?.icon ?? "sparkles")
  const [technologies, setTechnologies] = useState<string[]>(service?.technologies ?? [])
  const [isActive, setIsActive] = useState(service?.is_active ?? true)
  const [saving, setSaving] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) {
      toast.error("Title is required.")
      return
    }

    setSaving(true)
    try {
      const payload = { title, description, icon, technologies, is_active: isActive }
      const result = service
        ? await updateService(service.id, payload)
        : await createService(payload)
      if (result.ok) {
        toast.success(result.message)
        router.refresh()
        onClose()
      } else {
        toast.error(result.error)
      }
    } catch {
      toast.error("Something went wrong.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Field label="Title">
        <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Web Development" required />
      </Field>
      <Field label="Description">
        <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} />
      </Field>
      <Field label="Icon">
        <div className="flex flex-wrap gap-2">
          {ICON_OPTIONS.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setIcon(name)}
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-md border transition-colors",
                  icon === name
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/40"
                )}
                aria-label={`Icon ${name}`}
              >
                <IconByName name={name} className="h-5 w-5" />
              </button>
            ))}
          </div>
      </Field>
      <Field label="Technologies" hint="Optional tools & tags displayed on the card.">
        <TagInput value={technologies} onChange={setTechnologies} />
      </Field>
      <ToggleRow checked={isActive} onChange={setIsActive} label="Visible on site" />
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <SubmitButton disabled={saving}>{saving ? "Saving…" : "Save"}</SubmitButton>
      </div>
    </form>
  )
}

export function ServicesManager({ services }: { services: Service[] }) {
  const router = useRouter()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Service | null>(null)

  function openCreate() {
    setEditing(null)
    setDialogOpen(true)
  }
  function openEdit(service: Service) {
    setEditing(service)
    setDialogOpen(true)
  }

  async function handleDelete(id: string) {
    const result = await deleteService(id)
    if (result.ok) {
      toast.success(result.message)
      router.refresh()
    } else {
      toast.error(result.error)
    }
  }

  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">{services.length} services.</p>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" /> New service
        </Button>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[60px]">Icon</TableHead>
              <TableHead>Service</TableHead>
              <TableHead className="hidden lg:table-cell">Description</TableHead>
              <TableHead className="hidden md:table-cell">Tech</TableHead>
              <TableHead className="w-[90px]">Status</TableHead>
              <TableHead className="w-[110px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {services.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                  No services yet.
                </TableCell>
              </TableRow>
            ) : (
              services.map((service) => (
                  <TableRow key={service.id}>
                    <TableCell>
                      <span className="flex h-9 w-9 items-center justify-center rounded-md bg-muted text-primary">
                        <IconByName name={service.icon} className="h-4.5 w-4.5" />
                      </span>
                    </TableCell>
                    <TableCell className="font-medium">{service.title}</TableCell>
                    <TableCell className="hidden max-w-[280px] truncate text-muted-foreground lg:table-cell">
                      {service.description ?? "—"}
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <Badge variant="outline" className="font-mono text-[10px] uppercase">
                        {service.technologies?.length ?? 0} items
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={service.is_active ? "border-primary/30 text-primary" : "border-border text-muted-foreground"}>
                        {service.is_active ? "Live" : "Hidden"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" onClick={() => openEdit(service)} aria-label="Edit">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" aria-label="Delete">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete “{service.title}”?</AlertDialogTitle>
                              <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                onClick={() => handleDelete(service.id)}
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
        </Table>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              {editing ? "Edit service" : "New service"}
            </DialogTitle>
            <DialogDescription>
              {editing ? "Update the service details." : "Add a new service showcased on the site."}
            </DialogDescription>
          </DialogHeader>
          <ServiceEditor service={editing} onClose={() => setDialogOpen(false)} />
        </DialogContent>
      </Dialog>
    </>
  )
}