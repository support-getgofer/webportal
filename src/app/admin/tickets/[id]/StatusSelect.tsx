"use client";

import { CheckCircle2 } from "lucide-react";
import { useState, useTransition } from "react";
import {
  statusLabels,
  ticketStatuses,
  type TicketStatus,
} from "@/lib/tickets";
import { updateTicketStatus } from "./actions";

export function StatusSelect({
  ticketId,
  currentStatus,
}: {
  ticketId: string;
  currentStatus: TicketStatus;
}) {
  const [status, setStatus] = useState<TicketStatus>(currentStatus);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleChange(nextStatus: TicketStatus) {
    setStatus(nextStatus);
    setMessage("");
    setError("");

    startTransition(async () => {
      try {
        await updateTicketStatus(ticketId, nextStatus);
        setMessage("Status saved");
      } catch (updateError) {
        setStatus(status);
        setError(
          updateError instanceof Error
            ? updateError.message
            : "Unable to update status."
        );
      }
    });
  }

  return (
    <div className="space-y-3">
      <label htmlFor="status" className="block text-sm font-medium">
        Status
      </label>
      <select
        id="status"
        value={status}
        disabled={isPending}
        onChange={(event) => handleChange(event.target.value as TicketStatus)}
        className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {ticketStatuses.map((item) => (
          <option key={item} value={item}>
            {statusLabels[item]}
          </option>
        ))}
      </select>
      {message ? (
        <div className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-3 text-sm font-medium text-background shadow-lg">
          <CheckCircle2 className="h-4 w-4" />
          {message}
        </div>
      ) : null}
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
