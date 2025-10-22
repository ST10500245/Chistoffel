import * as React from "react";
import { View, Pressable, Text } from "react-native";

export const ContextMenu = (props: any) => <View {...props} />;
export const ContextMenuTrigger = (props: any) => <Pressable {...props} />;
export const ContextMenuGroup = (props: any) => <View {...props} />;
export const ContextMenuPortal = (props: any) => <>{props.children}</>;
export const ContextMenuSub = (props: any) => <View {...props} />;
export const ContextMenuRadioGroup = (props: any) => <View {...props} />;
export const ContextMenuSubTrigger = (props: any) => <Pressable {...props} />;
export const ContextMenuSubContent = (props: any) => <View {...props} />;
export const ContextMenuContent = (props: any) => <View {...props} />;
export const ContextMenuItem = (props: any) => <Pressable {...props} />;
export const ContextMenuCheckboxItem = (props: any) => <Pressable {...props} />;
export const ContextMenuRadioItem = (props: any) => <Pressable {...props} />;
export const ContextMenuLabel = (props: any) => <Text {...props} />;
export const ContextMenuSeparator = (props: any) => <View {...props} />;
export const ContextMenuShortcut = (props: any) => <Text {...props} />;

export default ContextMenu;
