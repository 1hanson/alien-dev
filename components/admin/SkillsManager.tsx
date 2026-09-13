"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Layers, Loader2, Pencil, Plus, Trash2 } from "lucide-react"
import { toast } from "sonner"

import { Field, SubmitButton, ToggleRow } from "@/components/admin/form"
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
import { createSkill, deleteSkill, updateSkill } from "@/lib/admin-actions"
import type { Skill } from "@/data/types"
import { cn } from "@/lib/utils"

const CATEGORIES = ["Frontend", "Backend", "Full Stack", "AI", "Design", "Mobile", "Tools"]

function SkillEditor({
  skill,
  onClose,
}: {
  skill: Skill | null
  onClose: () => void
}) {
  const [name, setName] = useState(skill?.name ?? "")
  const [category, setCategory] = useState(skill?.category ?? "")
  const [icon, setIcon] = useState(skill?.icon ?? "")
  const [proficiency, setProficiency] = useState(skill?.proficiency ?? "")
  const [isActive, setIsActive] = useState(skill?.is_active ?? true)
  const [saving, setSaving] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) {
      toast.error("Name is required.")
      return
    }

    setSaving(true)
    try {
      const payload = { name, category, icon, proficiency, is_active: isActive }
      const result = skill ? await updateSkill(skill.id, payload) : await createSkill(payload)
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
      <Field label="Name">
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. React" required />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Category">
          <Input value={category} onChange={(e) => setCategory(e.target.value)} list="skill-categories" placeholder="Frontend" />
        </Field>
        <Field label="Proficiency" hint="e.g. 4.5/5, Advanced, 90%">
          <Input value={proficiency} onChange={(e) => setProficiency(e.target.value)} placeholder="Advanced" />
        </Field>
      </div>
      <Field label="Icon name" hint="Optional: code, sparkles, palette, layers, web…">
        <Input value={icon} onChange={(e) => setIcon(e.target.value)} placeholder="code" />
      </Field>
      <ToggleRow checked={isActive} onChange={setIsActive} label="Visible on site" />
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <SubmitButton disabled={saving}>{saving ? "Saving…" : "Save"}</SubmitButton>
      </div>
      <datalist id="skill-categories">
        {CATEGORIES.map((c) => (
          <option key={c} value={c} />
        ))}
      </datalist>
    </form>
  )
}

function groupByCategory(skills: Skill[]): Map<string, Skill[]> {
  const map = new Map<string, Skill[]>()
  for (const skill of skills) {
    const key = skill.category || "Uncategorized"
    map.set(key, [...(map.get(key) ?? []), skill])
  }
  return map
}

export function SkillsManager({ skills }: { skills: Skill[] }) {
  const router = useRouter()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Skill | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)
  const grouped = groupByCategory(skills)

  function openCreate(category?: string) {
    setEditing({ id: "", name: "", category: category ?? "", icon: null, proficiency: null, display_order: 0, is_active: true, created_at: "", updated_at: "" })
    setDialogOpen(true)
  }
  function openEdit(skill: Skill) {
    setEditing(skill)
    setDialogOpen(true)
  }

  async function run(action: () => Promise<{ ok: boolean; message?: string; error?: string }>, id: string) {
    setBusyId(id)
    try {
      const result = await action()
      if (result.ok) {
        toast.success(result.message)
        router.refresh()
      } else {
        toast.error(result.error)
      }
    } catch {
      toast.error("Something went wrong.")
    } finally {
      setBusyId(null)
    }
  }

  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">{skills.length} skills across {grouped.size} categories.</p>
        <Button onClick={() => openCreate()}>
          <Plus className="h-4 w-4" /> New skill
        </Button>
      </div>

      <div className="space-y-10">
        {grouped.size === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card py-12 text-center text-muted-foreground">
            No skills yet.
          </div>
        ) : (
          Array.from(grouped.entries()).map(([category, items]) => (
            <section key={category}>
              <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-bold tracking-tight">
                <Layers className="h-4 w-4 text-primary" />
                {category}
                <button
                  type="button"
                  onClick={() => openCreate(category)}
                  className="ml-2 inline-flex h-6 w-6 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  aria-label={`Add skill to ${category}`}
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </h2>
              <div className="overflow-hidden rounded-xl border border-border bg-card">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Skill</TableHead>
                      <TableHead className="hidden sm:table-cell">Proficiency</TableHead>
                      <TableHead className="w-[90px]">Status</TableHead>
                      <TableHead className="w-[110px] text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map((skill) => {
                      const busy = busyId === skill.id
                      return (
                        <TableRow key={skill.id}>
                          <TableCell className="font-medium">{skill.name}</TableCell>
                          <TableCell className="hidden text-muted-foreground sm:table-cell">
                            {skill.proficiency ?? "—"}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className={cn(
                                skill.is_active ? "border-primary/30 text-primary" : "border-border text-muted-foreground",
                                "cursor-pointer"
                              )}
                              onClick={() =>
                                run(async () => {
                                  await updateSkill(skill.id, {
                                    name: skill.name,
                                    category: skill.category ?? "",
                                    icon: skill.icon ?? "",
                                    proficiency: skill.proficiency ?? "",
                                    is_active: !skill.is_active,
                                  })
                                  return { ok: true, message: skill.is_active ? "Hidden" : "Visible" }
                                }, skill.id)
                              }
                            >
                              {busy ? <Loader2 className="h-3 w-3 animate-spin" /> : skill.is_active ? "Live" : "Hidden"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center justify-end gap-1">
                              <Button variant="ghost" size="icon" onClick={() => openEdit(skill)} aria-label="Edit">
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
                                    <AlertDialogTitle>Delete “{skill.name}”?</AlertDialogTitle>
                                    <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction
                                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                      onClick={() => run(() => deleteSkill(skill.id), skill.id)}
                                    >
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            </section>
          ))
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-primary" />
              {editing?.id ? "Edit skill" : "New skill"}
            </DialogTitle>
            <DialogDescription>
              {editing?.id ? "Update the skill details." : "Add a skill to the site."}
            </DialogDescription>
          </DialogHeader>
          {editing ? (
            <SkillEditor skill={editing.id ? editing : null} onClose={() => setDialogOpen(false)} />
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  )
}