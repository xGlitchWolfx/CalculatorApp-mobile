import React, { useState } from "react";
import { Text, View, StyleSheet } from "react-native";
import FAB, { CalcKey } from "../components/FAB"; 
import { Colors } from "../constants/theme";

const evaluateExpression = (expression: string): number | string => {
    try {
        let expr = expression.replace(/x/g, "*").replace(/÷/g, "/");
        expr = expr.trim().replace(/[\+\-\*\/]$/, '');
        
        let result = eval(expr);
        
        if (!isFinite(result) || isNaN(result)) {
            return "Error";
        }
        return Number(result.toFixed(10));
        
    } catch {
        return "Error";
    }
};

export default function CalculatorApp() {
    const [display, setDisplay] = useState("0");

    const onKey = (d: CalcKey) => {
        
        if (d === "0" || d === "1" || d === "2" || d === "3" || d === "4" || d === "5" || d === "6" || d === "7" || d === "8" || d === "9") {
            if (display === "0") {
                setDisplay(d);
            } else {
                setDisplay(display + d);
            }
            return;
        }

        else if (d === "C") {
            setDisplay("0");
        } 
        
        else if (d === "del") {
            let newDisplay = display.trimEnd().slice(0, -1).trimEnd();
            if (newDisplay === "" || newDisplay === "-") {
                setDisplay("0");
            } else {
                setDisplay(newDisplay);
            }
        } 
        
        else if (d === ".") {
            if (!display.includes(".")) {
                setDisplay(display + ".");
            }
        } 
        
        else if (d === "+/-") {
            const tokens = display.trim().split(" ");
            const last = tokens[tokens.length - 1];
            
            if (last && !isNaN(Number(last))) {
                tokens[tokens.length - 1] = last.charAt(0) === "-" ? last.substring(1) : "-" + last;
                setDisplay(tokens.join(" "));
            }
        }

        else if (d === "+" || d === "-" || d === "x" || d === "/") {
            const lastChar = display.trim().slice(-1);

            if (display === "0" && d !== "-") {
                return;
            }

            if (lastChar !== "+" && lastChar !== "-" && lastChar !== "x" && lastChar !== "/") {
                 setDisplay(display + " " + d + " ");
            } else {
                 setDisplay(display.slice(0, -3) + " " + d + " ");
            }
        }

        else if (d === "=") {
            const result = evaluateExpression(display);
            setDisplay(String(result));
        }
    };

    const Row = ({ children }: { children: React.ReactNode }) => (
        <View style={styles.row}>
            {children}
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.displayArea}>
                <Text style={styles.displayText}>
                    {display}
                </Text>
            </View>

            <Row>
                <FAB digit="C" onKey={onKey} bg={Colors.lightGray} color={Colors.background} />
                <FAB digit="+/-" label="±" onKey={onKey} bg={Colors.lightGray} color={Colors.background} />
                <FAB digit="del" label="del" onKey={onKey} bg={Colors.lightGray} color={Colors.background} />
                <FAB digit="/" label="÷" onKey={onKey} bg={Colors.orange} />
            </Row>
            <Row>
                <FAB digit="7" onKey={onKey} bg={Colors.darkGray} />
                <FAB digit="8" onKey={onKey} bg={Colors.darkGray} />
                <FAB digit="9" onKey={onKey} bg={Colors.darkGray} />
                <FAB digit="x" label="×" onKey={onKey} bg={Colors.orange} />
            </Row>
            <Row>
                <FAB digit="4" onKey={onKey} bg={Colors.darkGray} />
                <FAB digit="5" onKey={onKey} bg={Colors.darkGray} />
                <FAB digit="6" onKey={onKey} bg={Colors.darkGray} />
                <FAB digit="-" onKey={onKey} bg={Colors.orange} />
            </Row>
            <Row>
                <FAB digit="1" onKey={onKey} bg={Colors.darkGray} />
                <FAB digit="2" onKey={onKey} bg={Colors.darkGray} />
                <FAB digit="3" onKey={onKey} bg={Colors.darkGray} />
                <FAB digit="+" onKey={onKey} bg={Colors.orange} />
            </Row>
            <Row>
                <FAB digit="0" onKey={onKey} extended bg={Colors.darkGray} /> 
                <FAB digit="." onKey={onKey} bg={Colors.darkGray} />
                <FAB digit="=" onKey={onKey} bg={Colors.orange} />
            </Row>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        padding: 16,
        justifyContent: "flex-end",
    },
    displayArea: {
        minHeight: 120,
        justifyContent: "flex-end",
        alignItems: "flex-end",
        marginBottom: 24,
    },
    displayText: {
        color: Colors.textPrimary,
        fontSize: 64,
        fontWeight: "300",
    },
    row: {
        flexDirection: "row",
        gap: 12,
        marginBottom: 12,
        justifyContent: "space-between",
    }
});