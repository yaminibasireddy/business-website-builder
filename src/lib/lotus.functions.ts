import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";

export const getPublicLotus = createServerFn({ method: "GET" }).handler(async () => {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  const url = process.env["SUPABASE_URL"]!;
  const client = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`)
          headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
  const [beds, photos] = await Promise.all([
    client.from("bed_availability").select("property_id,sharing,beds_left,updated_at").limit(20),
    client
      .from("gallery_photos")
      .select("id,property_id,category,caption,storage_path")
      .order("created_at", { ascending: false })
      .limit(60),
  ]);
  const paths = photos.data?.map((photo) => photo.storage_path) ?? [];
  const signed = paths.length
    ? await client.storage.from("lotus-gallery").createSignedUrls(paths, 3600)
    : null;
  return {
    beds: beds.data ?? [],
    photos: (photos.data ?? []).flatMap((photo) => {
      const signedUrl = signed?.data?.find((item) => item.path === photo.storage_path)?.signedUrl;
      return signedUrl
        ? [{ ...photo, url: signedUrl.replace(url, import.meta.env["VITE_SUPABASE_URL"]) }]
        : [];
    }),
    unavailable: Boolean(beds.error || photos.error || signed?.error),
  };
});

export const getOwnerAccess = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.rpc("claim_lotus_owner");
    if (error) throw new Error("Unable to check owner access. Please try again.");
    return { allowed: data === true };
  });

export const updateBeds = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    z.object({
      propertyId: z.string(),
      sharing: z.string(),
      count: z.number().int().min(0).max(1000).nullable(),
    }),
  )
  .handler(async ({ data, context }) => {
    const role = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (role.error || !role.data) throw new Error("Owner access is required.");
    const result = await context.supabase
      .from("bed_availability")
      .update({ beds_left: data.count })
      .eq("property_id", data.propertyId)
      .eq("sharing", data.sharing)
      .select("property_id")
      .single();
    if (result.error) throw new Error("The availability update could not be saved.");
    return { saved: true };
  });

export const addGalleryPhoto = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    z.object({
      propertyId: z.enum(["thoraipakkam", "sholinganallur", "luxury-sholinganallur"]),
      category: z.enum(["Rooms", "Dining & Kitchen", "Common Areas", "Exterior"]),
      caption: z.string().trim().min(1).max(200),
      path: z.string().regex(/^photos\/[a-f0-9-]+\.(jpg|png|webp)$/),
    }),
  )
  .handler(async ({ data, context }) => {
    const role = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (role.error || !role.data) throw new Error("Owner access is required.");
    const result = await context.supabase
      .from("gallery_photos")
      .insert({
        property_id: data.propertyId,
        category: data.category,
        caption: data.caption,
        storage_path: data.path,
      });
    if (result.error) throw new Error("The photo details could not be saved.");
    return { saved: true };
  });

export const removeGalleryPhoto = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ id: z.string().uuid() }))
  .handler(async ({ data, context }) => {
    const role = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (role.error || !role.data) throw new Error("Owner access is required.");
    const photo = await context.supabase
      .from("gallery_photos")
      .select("storage_path")
      .eq("id", data.id)
      .single();
    if (photo.error) throw new Error("Photo not found.");
    const removed = await context.supabase.storage
      .from("lotus-gallery")
      .remove([photo.data.storage_path]);
    if (removed.error) throw new Error("The photo could not be removed.");
    const result = await context.supabase.from("gallery_photos").delete().eq("id", data.id);
    if (result.error) throw new Error("The photo details could not be removed. Please try again.");
    return { removed: true };
  });
