import React, { memo } from "react";
import {
    Pressable,
    PressableProps,
    StyleSheet,
    Text,
    ViewStyle,
} from "react-native";
import * as Haptics from 'expo-haptics'; 

export type CalcKey = 
    | "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" 
    | "C" | "+/-" | "del" | "/" | "x" | "-" | "+" | "=" | ".";

export interface FABProps extends Omit<PressableProps, "onPress" | "children" | "style"> {
    digit: CalcKey;
    onKey: (key: CalcKey) => void;
    label?: string;
    size?: number; 
    extended?: boolean; 
    bg?: string; 
    color?: string; 
    style?: ViewStyle; 
}

const FAB = memo(function FAB({
    digit,
    onKey,
    label,
    size = 64,
    extended = false,
    bg = "#2f2f2f",
    color = "#ffffff",
    style,
    ...rest
}: FABProps) {
    const shape: ViewStyle = extended
        ? { height: size, borderRadius: size / 2, flex: 2, paddingHorizontal: 24 }
        : { height: size, borderRadius: size / 2, flex: 1 };
    return (
        <Pressable
            onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                onKey(digit);
            }} 
            android_ripple={{ color: "rgba(255,255,255,0.15)", borderless: false }}
            style={({ pressed }) => [
                styles.base, 
                shape, 
                { backgroundColor: bg }, 
                style,
                { opacity: pressed ? 0.7 : 1 } 
            ]}
            {...rest}
        >
            <Text
                style={[styles.label, { color, fontSize: Math.min(22, size * 0.35) }]}
            >
                {label ?? digit}
            </Text>
        </Pressable>
    );
});

const styles = StyleSheet.create({
    base: {
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
    },
    label: {
        fontWeight: "600",
    },
});

export default FAB;