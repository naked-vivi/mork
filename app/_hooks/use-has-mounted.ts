"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => undefined;

export const useHasMounted = (): boolean =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
