import { queryOptions, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { getPublicLotus } from "./lotus.functions";

export const lotusQueryOptions = () =>
  queryOptions({ queryKey: ["public-lotus"], queryFn: () => getPublicLotus(), staleTime: 30_000 });
export function useLotusUpdates() {
  const queryClient = useQueryClient();
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const refresh = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        void queryClient.invalidateQueries({ queryKey: ["public-lotus"] });
      }, 150);
    };
    let subscribed = false;
    const channel = supabase
      .channel(`lotus-${crypto.randomUUID()}`)
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "bed_availability" },
        refresh,
      )
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "gallery_photos" },
        refresh,
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          if (subscribed) refresh();
          subscribed = true;
        }
      });
    const onFocus = () => refresh();
    window.addEventListener("focus", onFocus);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("focus", onFocus);
      void supabase.removeChannel(channel);
    };
  }, [queryClient]);
}
