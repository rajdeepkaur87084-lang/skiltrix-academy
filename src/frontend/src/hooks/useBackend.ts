import { createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMemo } from "react";

export function useBackend() {
  const { actor, isFetching } = useActor(createActor);

  const backend = useMemo(() => {
    if (!actor) return null;
    return actor;
  }, [actor]);

  return { backend, isLoading: isFetching };
}
