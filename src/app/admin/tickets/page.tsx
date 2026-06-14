import { ChevronRight, Inbox } from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import {
  formatRelativeDate,
  normalizeStatus,
  statusBadgeClasses,
  statusLabels,
  ticketStatuses,
  type Ticket,
  type TicketStatus,
} from "@/lib/tickets";

const filterItems = [
  { label: "All", value: "all" },
  ...ticketStatuses.map((status) => ({
    label: statusLabels[status],
    value: status,
  })),
];

function truncate(value: string | null, length = 60) {
  if (!value) return "No subject";
  return value.length > length ? `${value.slice(0, length - 1)}...` : value;
}

export const metadata = {
  title: "Tickets | getgofer.ai Admin",
};

export default async function TicketsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const activeStatus = ticketStatuses.includes(status as TicketStatus)
    ? (status as TicketStatus)
    : "all";
  const supabase = await createClient();
  let query = supabase
    .schema("gofer_tbls")
    .from("tickets")
    .select(
      "id,ticket_id,name,email,category,subject,description,attachment_url,app_name,created_at,status,ai_draft"
    )
    .order("created_at", { ascending: false });

  if (activeStatus !== "all") {
    query = query.eq("status", activeStatus);
  }

  const { data, error } = await query.returns<Ticket[]>();

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-5 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
        Unable to load tickets: {error.message}
      </div>
    );
  }

  const tickets = data ?? [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Admin ticket queue
          </p>
          <h2 className="mt-1 text-3xl font-semibold tracking-normal">
            Tickets
          </h2>
        </div>
        <p className="text-sm text-muted-foreground">
          {tickets.length} {tickets.length === 1 ? "ticket" : "tickets"}
        </p>
      </div>

      <div className="no-scrollbar flex gap-2 overflow-x-auto">
        {filterItems.map((item) => {
          const isActive = activeStatus === item.value;
          const href =
            item.value === "all" ? "/admin/tickets" : `?status=${item.value}`;

          return (
            <Link
              key={item.value}
              href={href}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                isActive
                  ? "bg-indigo-500 text-white"
                  : "border border-border bg-background text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-background">
        {tickets.length ? (
          <div className="overflow-x-auto">
            <table className="min-w-[900px] w-full text-left text-sm">
              <thead className="border-b border-border bg-muted/60 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-semibold">Ticket ID</th>
                  <th className="px-4 py-3 font-semibold">Name</th>
                  <th className="px-4 py-3 font-semibold">Subject</th>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">App</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">
                    <span className="sr-only">Open</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {tickets.map((ticket) => {
                  const normalizedStatus = normalizeStatus(ticket.status);

                  return (
                    <tr
                      key={ticket.id}
                      className="transition hover:bg-muted/40"
                    >
                      <td className="px-4 py-4 font-medium">
                        <Link href={`/admin/tickets/${ticket.id}`}>
                          {ticket.ticket_id || ticket.id.slice(0, 8)}
                        </Link>
                      </td>
                      <td className="px-4 py-4 text-muted-foreground">
                        {ticket.name || "Unknown"}
                      </td>
                      <td className="px-4 py-4">
                        <Link href={`/admin/tickets/${ticket.id}`}>
                          {truncate(ticket.subject)}
                        </Link>
                      </td>
                      <td className="px-4 py-4 text-muted-foreground">
                        {ticket.category || "Uncategorized"}
                      </td>
                      <td className="px-4 py-4 text-muted-foreground">
                        {ticket.app_name || "Unknown"}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusBadgeClasses[normalizedStatus]}`}
                        >
                          {statusLabels[normalizedStatus]}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-muted-foreground">
                        {formatRelativeDate(ticket.created_at)}
                      </td>
                      <td className="px-4 py-4">
                        <Link
                          href={`/admin/tickets/${ticket.id}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-muted"
                          aria-label="Open ticket"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <Inbox className="mb-3 h-10 w-10 text-muted-foreground" />
            <h3 className="text-lg font-semibold tracking-normal">
              No tickets found
            </h3>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Tickets submitted through the support widget will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
