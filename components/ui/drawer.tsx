"use client";

import { Platform } from "react-native";

let impl: any;

if (Platform && Platform.OS === "web") {
  // Web: use the vaul-backed implementation
  impl = require("./drawer.web").default;
} else {
  // Native: use the React Native implementation
  impl = require("./drawer.native").default;
}

export const Drawer = (props: any) => impl(props);
export const DrawerTrigger = (props: any) => (require("./drawer.web").DrawerTrigger as any)(props);
export const DrawerPortal = (props: any) => (require("./drawer.web").DrawerPortal as any)(props);
export const DrawerClose = (props: any) => (require("./drawer.web").DrawerClose as any)(props);
export const DrawerOverlay = (props: any) => (require("./drawer.web").DrawerOverlay as any)(props);
export const DrawerContent = (props: any) => (require("./drawer.web").DrawerContent as any)(props);
export const DrawerHeader = (props: any) => (require("./drawer.web").DrawerHeader as any)(props);
export const DrawerFooter = (props: any) => (require("./drawer.web").DrawerFooter as any)(props);
export const DrawerTitle = (props: any) => (require("./drawer.web").DrawerTitle as any)(props);
export const DrawerDescription = (props: any) => (require("./drawer.web").DrawerDescription as any)(props);
