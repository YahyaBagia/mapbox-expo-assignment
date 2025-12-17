import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ToggleOption {
    label: string;
    value: string;
}

interface ToggleGroupProps {
    options: ToggleOption[];
    selectedValue: string;
    onSelect: (value: any) => void;
}

export const ToggleGroup: React.FC<ToggleGroupProps> = ({
    options,
    selectedValue,
    onSelect,
}) => {
    return (
        <View style={styles.toggleGroup}>
            {options.map((option, index) => {
                const isFirst = index === 0;
                const isLast = index === options.length - 1;
                const isActive = selectedValue === option.value;

                return (
                    <TouchableOpacity
                        key={option.value}
                        style={[
                            styles.toggleButton,
                            isFirst && styles.toggleLeft,
                            isLast && styles.toggleRight,
                            isActive && styles.toggleButtonActive,
                        ]}
                        onPress={() => onSelect(option.value)}
                    >
                        <Text
                            style={[
                                styles.toggleText,
                                isActive && styles.toggleTextActive,
                            ]}
                        >
                            {option.label}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    toggleGroup: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderRadius: 12,
        padding: 2,
    },
    toggleButton: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 10,
    },
    toggleLeft: {
        borderTopRightRadius: 0,
        borderBottomRightRadius: 0,
    },
    toggleRight: {
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
    },
    toggleButtonActive: {
        backgroundColor: '#2E3B6F',
    },
    toggleText: {
        fontSize: 13,
        fontWeight: '500',
        color: '#666',
    },
    toggleTextActive: {
        color: '#FFF',
        fontWeight: '600',
    },
});
