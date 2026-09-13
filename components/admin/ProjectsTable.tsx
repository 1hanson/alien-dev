"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { ExternalLink, Eye, EyeOff, Loader2, Pencil, Star, Trash2 } from "lucide-react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
import { deleteProject, setProjectActive, setProjectFeatured } from "@/lib/admin-actions"
import type { ProjectWithImages } from "@/data/types"
import { cn } from "@/lib/utils"

interface ProjectsManagerProps {
  projects: ProjectWithImages[]
}

export function ProjectsTable({ projects }: ProjectsManagerProps) {
  const router = useRouter()
  const [busyId, setBusyId] = useState<string | null>(null)

  async function run(action: () => Promise<{ ok: boolean; message?: string; error?: string }>, id: string) {
    setBusyId(id)
    try {
      const result = await action()
      if (result.ok) {
        toast.success(result.message ?? "Done")
        router.refresh()
      } else {
        toast.error(result.error ?? "Failed")
      }
    } catch {
      toast.error("Something went wrong.")
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[64px]">Img</TableHead>
            <TableHead>Title</TableHead>
            <TableHead className="hidden md:table-cell">Category</TableHead>
            <TableHead className="hidden lg:table-cell">Slug</TableHead>
            <TableHead className="w-[150px]">Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                No projects yet.{" "}
                <Link href="/admin/projects/new" className="text-primary hover:underline">
                  Create the first one.
                </Link>
              </TableCell>
            </TableRow>
          ) : (
            projects.map((project) => {
              const busy = busyId === project.id
              return (
                <TableRow key={project.id}>
                  <TableCell>
                    {project.image_url ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={project.image_url}
                        alt=""
                        width={56}
                        height={40}
                        className="aspect-[4/3] w-14 rounded object-cover"
                      />
                    ) : (
                      <span className="flex aspect-[4/3] w-14 items-center justify-center rounded bg-muted font-mono text-[9px] uppercase text-muted-foreground">
                        Art
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Link href={`/admin/projects/${project.id}/edit`} className="font-medium hover:text-primary">
                      {project.title}
                    </Link>
                    {project.featured ? (
                      <Star className="ml-2 inline h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ) : null}
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">
                    {project.category ?? "—"}
                  </TableCell>
                  <TableCell className="hidden font-mono text-xs text-muted-foreground lg:table-cell">
                    {project.slug}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      <Badge
                        variant="outline"
                        className={cn(
                          project.is_active
                            ? "border-primary/30 text-primary"
                            : "border-border text-muted-foreground"
                        )}
                      >
                        {project.is_active ? "Live" : "Hidden"}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Toggle featured"
                        title="Toggle featured"
                        disabled={busy}
                        onClick={() => run(() => setProjectFeatured(project.id), project.id)}
                      >
                        <Star
                          className={cn("h-4 w-4", project.featured && "fill-amber-400 text-amber-400")}
                        />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Toggle visibility"
                        title="Toggle visibility"
                        disabled={busy}
                        onClick={() => run(() => setProjectActive(project.id), project.id)}
                      >
                        {project.is_active ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                      <Button asChild variant="ghost" size="icon" aria-label="View live" title="View live">
                        <a href={`/projects/${project.slug}`} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                      <Button asChild variant="ghost" size="icon" aria-label="Edit" title="Edit">
                        <Link href={`/admin/projects/${project.id}/edit`}>
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon" aria-label="Delete" title="Delete">
                            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete “{project.title}”?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This removes the project and its gallery images. This cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              onClick={() => run(() => deleteProject(project.id), project.id)}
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
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}