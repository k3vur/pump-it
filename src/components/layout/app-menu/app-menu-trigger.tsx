import { Drawer, mergeProps } from "@base-ui/react";

import { AppMenuHandle } from "./app-menu-handle";

type AppMenuTriggerProps = Readonly<Drawer.Trigger.Props>;

export function AppMenuTrigger(props: AppMenuTriggerProps) {
  return (
    <Drawer.Trigger
      {...mergeProps(props, { className: "focus:outline-none", handle: AppMenuHandle })}
    />
  );
}
