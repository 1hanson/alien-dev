"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Loader2, Mail, Reply, Trash2 } from "lucide-react"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { deleteMessage, updateMessageStatus } from "@/lib/admin-actions"
import type { ContactMessage, ContactMessageStatus } from "@/data/types"
import { cn } from "@/lib/utils"

const STATUS_OPTIONS: { value: ContactMessageStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "read", label: "Read" },
  { value: "replied", label: "Replied" },
  { value: "archived", label: "Archived" },
]

const STATUS_STYLES: Record<ContactMessageStatus, string> = {
  new: "bg-primary/15 text-primary border-primary/30",
  read: "bg-blue-500/15 text-blue-500 border-blue-500/30",
  replied: "bg-violet-500/15 text-violet-500 border-violet-500/30",
  archived: "bg-muted text-muted-foreground border-border",
}

export function MessagesManager({ messages }: { messages: ContactMessage[] }) {
  const router = useRouter()
  const [busyId, setBusyId] = useState<string | null>(null)

  const counts = statusCounts(messages)

  async function setStatus(messageId: string, status: ContactMessageStatus) {
    setBusyId(messageId)
    const result = await updateMessageStatus(messageId, status)
    if (result.ok) {
      toast.success(result.message)
      router.refresh()
    } else {
      toast.error(result.error)
    }
    setBusyId(null)
  }

  async function handleDelete(messageId: string) {
    const result = await deleteMessage(messageId)
    if (result.ok) {
      toast.success(result.message)
      router.refresh()
    } else {
      toast.error(result.error)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {STATUS_OPTIONS.map((option) => (
          <Badge key={option.value} variant="outline" className={cn(STATUS_STYLES[option.value], "gap-1.5 px-3 py-1")}>
            {option.label}
            <span className="font-mono">{counts[option.value]}</span>
          </Badge>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>From</TableHead>
              <TableHead className="hidden md:table-cell">Subject / message</TableHead>
              <TableHead className="hidden lg:table-cell">Received</TableHead>
              <TableHead className="w-[130px]">Status</TableHead>
              <TableHead className="w-[130px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {messages.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="py-12 text-center text-muted-foreground">
                  Inbox zero. New messages arrive here via the contact form.
                </TableCell>
              </TableRow>
            ) : (
              messages.map((message) => {
                const busy = busyId === message.id
                return (
                  <TableRow key={message.id} className="align-top">
                    <TableCell className="max-w-[220px]">
                      <p className="font-medium">{message.name}</p>
                      <a href={`mailto:${message.email}`} className="break-all text-xs text-muted-foreground hover:text-primary">
                        {message.email}
                      </a>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <p className="max-w-[360px] truncate text-sm font-medium">
                        {message.subject || "No subject"}
                      </p>
                      <p className="line-clamp-2 max-w-[360px] text-sm text-muted-foreground">
                        {message.message}
                      </p>
                    </TableCell>
                    <TableCell className="hidden whitespace-nowrap font-mono text-xs text-muted-foreground lg:table-cell">
                      {new Date(message.created_at).toLocaleString(undefined, {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </TableCell>
                    <TableCell>
                      {busy ? (
                        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                      ) : (
                        <Select value={message.status} onValueChange={(v) => setStatus(message.id, v as ContactMessageStatus)}>
                          <SelectTrigger className="h-8 w-[112px]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {STATUS_OPTIONS.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          asChild
                          variant="ghost"
                          size="icon"
                          aria-label="Open message"
                          title="View message"
                        >
                          <a href={`mailto:${message.email}`}>
                            <Mail className="h-4 w-4" />
                          </a>
                        </Button>
                        <Button
                          asChild
                          variant="ghost"
                          size="icon"
                          aria-label="Reply"
                          title={`Reply to ${message.name}`}
                        >
                          <a href={`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject ?? ""}`)}`}>
                            <Reply className="h-4 w-4" />
                          </a>
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" aria-label="Delete" title="Delete message">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete this message?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This permanently removes the message from “{message.name}”.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                onClick={() => handleDelete(message.id)}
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
    </div>
  )
}

function statusCounts(messages: ContactMessage[]): Record<ContactMessageStatus, number> {
  const counts: Record<ContactMessageStatus, number> = {
    new: 0,
    read: 0,
    replied: 0,
    archived: 0,
  }
  for (const message of messages) {
    counts[message.status] = (counts[message.status] ?? 0) + 1
  }
  return counts
}