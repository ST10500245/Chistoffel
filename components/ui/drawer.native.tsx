import * as React from "react";
import { View, Modal, Pressable } from "react-native";

import { cn } from "./utils";

export function Drawer({ children, visible, onRequestClose, style, ...props }: any) {
  return (
    <Modal visible={!!visible} onRequestClose={onRequestClose} transparent>
      <View style={{ flex: 1 }}>{children}</View>
    </Modal>
  );
}

export function DrawerTrigger(props: any) {
  return <Pressable {...props} />;
}

export function DrawerPortal(props: any) {
  return <>{props.children}</>;
}

export function DrawerClose(props: any) {
  return <Pressable accessibilityRole="button" {...props} />;
}

export function DrawerOverlay({ style, ...props }: any) {
  return <View style={[{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.5)" }, style]} {...props} />;
}

export function DrawerContent({ children, style, ...props }: any) {
  return <View style={[{ backgroundColor: "white" }, style]} {...props}>{children}</View>;
}

export function DrawerHeader(props: any) {
  return <View {...props} />;
}

export function DrawerFooter(props: any) {
  return <View {...props} />;
}

export function DrawerTitle(props: any) {
  return <View {...props} />;
}

export function DrawerDescription(props: any) {
  return <View {...props} />;
}

export default Drawer;
