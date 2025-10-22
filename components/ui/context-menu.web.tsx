"use client";

import * as React from "react";
import * as ContextMenuPrimitive from "@radix-ui/react-context-menu";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react";

import { cn } from "./utils";

export const ContextMenu = (props: any) => <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />;
export const ContextMenuTrigger = (props: any) => <ContextMenuPrimitive.Trigger data-slot="context-menu-trigger" {...props} />;
export const ContextMenuGroup = (props: any) => <ContextMenuPrimitive.Group data-slot="context-menu-group" {...props} />;
export const ContextMenuPortal = (props: any) => <ContextMenuPrimitive.Portal data-slot="context-menu-portal" {...props} />;
export const ContextMenuSub = (props: any) => <ContextMenuPrimitive.Sub data-slot="context-menu-sub" {...props} />;
export const ContextMenuRadioGroup = (props: any) => <ContextMenuPrimitive.RadioGroup data-slot="context-menu-radio-group" {...props} />;
export const ContextMenuSubTrigger = (props: any) => <ContextMenuPrimitive.SubTrigger data-slot="context-menu-sub-trigger" {...props} />;
export const ContextMenuSubContent = (props: any) => <ContextMenuPrimitive.SubContent data-slot="context-menu-sub-content" {...props} />;
export const ContextMenuContent = (props: any) => <ContextMenuPrimitive.Content data-slot="context-menu-content" {...props} />;
export const ContextMenuItem = (props: any) => <ContextMenuPrimitive.Item data-slot="context-menu-item" {...props} />;
export const ContextMenuCheckboxItem = (props: any) => <ContextMenuPrimitive.CheckboxItem data-slot="context-menu-checkbox-item" {...props} />;
export const ContextMenuRadioItem = (props: any) => <ContextMenuPrimitive.RadioItem data-slot="context-menu-radio-item" {...props} />;
export const ContextMenuLabel = (props: any) => <ContextMenuPrimitive.Label data-slot="context-menu-label" {...props} />;
export const ContextMenuSeparator = (props: any) => <ContextMenuPrimitive.Separator data-slot="context-menu-separator" {...props} />;
export const ContextMenuShortcut = (props: any) => <span data-slot="context-menu-shortcut" {...props} />;

export default ContextMenu;
