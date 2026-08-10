"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { orderService } from "@/lib/services/orderService";
import type { OrderStatus } from "@/lib/types";

const OWNER_COOKIE_NAME = "owner_session";

export async function ownerLoginAction(formData: FormData) {
  const password = formData.get("password");
  const next = formData.get("next")?.toString() || "/owner/orders";

  if (typeof password !== "string" || !process.env.OWNER_DASHBOARD_PASSWORD || password !== process.env.OWNER_DASHBOARD_PASSWORD) {
    redirect(`/owner/login?error=1&next=${encodeURIComponent(next)}`);
  }

  cookies().set(OWNER_COOKIE_NAME, password, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  redirect(next);
}

export async function ownerLogoutAction() {
  cookies().set(OWNER_COOKIE_NAME, "", { path: "/", maxAge: 0 });
  redirect("/owner/login");
}

export async function updateOrderStatusAction(orderId: string, status: OrderStatus) {
  await orderService.updateOrderStatus(orderId, status);
  revalidatePath("/owner/orders");
}
