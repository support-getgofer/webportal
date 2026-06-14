"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { ticketStatuses } from "@/lib/tickets";

const statusSchema = z.enum(ticketStatuses);

export async function updateTicketStatus(ticketId: string, status: string) {
  const parsedStatus = statusSchema.safeParse(status);

  if (!parsedStatus.success) {
    throw new Error("Invalid ticket status.");
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("You must be signed in to update tickets.");
  }

  const { error } = await supabase
    .schema("gofer_tbls")
    .from("tickets")
    .update({ status: parsedStatus.data })
    .eq("id", ticketId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath(`/admin/tickets/${ticketId}`);
  revalidatePath("/admin/tickets");
}
