"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Ban, CheckCircle } from "lucide-react"

interface SuspendDialogProps {
  influencerId: string
  currentStatus: string
}

export function SuspendDialog({ influencerId, currentStatus }: SuspendDialogProps) {
  const [open, setOpen] = useState(false)
  const [reason, setReason] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isSuspended = currentStatus === "suspended"

  const handleSubmit = async () => {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log("[v0] Influencer status changed:", influencerId, reason)
    setIsSubmitting(false)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={isSuspended ? "default" : "destructive"}>
          {isSuspended ? (
            <>
              <CheckCircle className="mr-2 h-4 w-4" />
              Activate
            </>
          ) : (
            <>
              <Ban className="mr-2 h-4 w-4" />
              Suspend
            </>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isSuspended ? "Activate Influencer" : "Suspend Influencer"}</DialogTitle>
          <DialogDescription>
            {isSuspended
              ? "This will restore the influencer's access to the platform."
              : "This will temporarily disable the influencer's access to the platform."}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="reason">Reason {!isSuspended && "(Required)"}</Label>
            <Textarea
              id="reason"
              placeholder={isSuspended ? "Optional note..." : "Enter reason for suspension..."}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={4}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            variant={isSuspended ? "default" : "destructive"}
            onClick={handleSubmit}
            disabled={isSubmitting || (!isSuspended && !reason)}
          >
            {isSubmitting ? "Processing..." : isSuspended ? "Activate" : "Suspend"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
