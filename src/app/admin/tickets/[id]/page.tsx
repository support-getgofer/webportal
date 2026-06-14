import { ArrowLeft, ExternalLink, Paperclip } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  formatFullDate,
  normalizeStatus,
  statusBadgeClasses,
  statusLabels,
  type Ticket,
} from "@/lib/tickets";
import { StatusSelect } from "./StatusSelect";

export const metadata = {
  title: "Ticket Detail | getgofer.ai Admin",
};

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="border-b border-border py-3 last:border-0">
      <dt className="text-xs font-semibold uppercase text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-1 break-words text-sm">{value}</dd>
    </div>
  );
}

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: ticket, error } = await supabase
    .schema("gofer_tbls")
    .from("tickets")
    .select(
      "id,ticket_id,name,email,category,subject,description,attachment_url,app_name,created_at,status,ai_draft"
    )
    .eq("id", id)
    .single<Ticket>();

  if (error || !ticket) {
    notFound();
  }

  const status = normalizeStatus(ticket.status);

  return (
    <div className="space-y-6">
      <Link
        href="/admin/tickets"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to tickets
      </Link>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            {ticket.ticket_id || ticket.id}
          </p>
          <h2 className="mt-2 max-w-4xl text-3xl font-semibold tracking-normal">
            {ticket.subject || "No subject"}
          </h2>
        </div>
        <span
          className={`inline-flex w-fit rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ${statusBadgeClasses[status]}`}
        >
          {statusLabels[status]}
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <section className="rounded-lg border border-border bg-background p-6">
          <h3 className="text-lg font-semibold tracking-normal">Description</h3>
          <div className="mt-4 whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
            {ticket.description || "No description was provided."}
          </div>

          {ticket.attachment_url ? (
            <div className="mt-8 rounded-lg border border-border bg-muted/40 p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-medium">
                <Paperclip className="h-4 w-4" />
                Attachment
              </div>
              <a
                href={ticket.attachment_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 break-all text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-300"
              >
                {ticket.attachment_url}
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>
            </div>
          ) : null}
        </section>

        <aside className="space-y-6">
          <section className="rounded-lg border border-border bg-background p-6">
            <h3 className="text-lg font-semibold tracking-normal">Details</h3>
            <dl className="mt-4">
              <DetailRow label="Name" value={ticket.name || "Unknown"} />
              <DetailRow
                label="Email"
                value={
                  ticket.email ? (
                    <a
                      href={`mailto:${ticket.email}`}
                      className="text-indigo-600 hover:underline dark:text-indigo-300"
                    >
                      {ticket.email}
                    </a>
                  ) : (
                    "Unknown"
                  )
                }
              />
              <DetailRow
                label="Category"
                value={ticket.category || "Uncategorized"}
              />
              <DetailRow label="App" value={ticket.app_name || "Unknown"} />
              <DetailRow
                label="Submitted"
                value={formatFullDate(ticket.created_at)}
              />
            </dl>
            <div className="mt-5 border-t border-border pt-5">
              <StatusSelect ticketId={ticket.id} currentStatus={status} />
            </div>
          </section>

          <section className="rounded-lg border border-dashed border-border bg-muted/50 p-6">
            <h3 className="text-lg font-semibold tracking-normal">
              AI reply draft
            </h3>
            <div className="mt-4 rounded-lg bg-background p-4 text-sm text-muted-foreground">
              {ticket.ai_draft || "AI reply draft - coming soon"}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
