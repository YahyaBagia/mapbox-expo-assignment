import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

interface FilterChipProps {
    label: string;
    value: string;
    isActive: boolean;
    onPress: (value: string) => void;
}

export const FilterChip: React.FC<FilterChipProps> = ({
    label,
    value,
    isActive,
    onPress,
}) => {
    return (
        <TouchableOpacity
            style={[
                styles.filterChip,
                isActive && styles.filterChipActive,
            ]}
            onPress={() => onPress(value)}
        >
            <Text
                style={[
                    styles.filterChipText,
                    isActive && styles.filterChipTextActive,
                ]}
            >
                {label}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    filterChip: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    filterChipActive: {
        backgroundColor: '#2E3B6F',
    },
    filterChipText: {
        fontSize: 13,
        fontWeight: '500',
        color: '#333',
    },
    filterChipTextActive: {
        color: '#FFF',
        fontWeight: '600',
    },
});
