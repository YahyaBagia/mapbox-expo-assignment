import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

interface MapControlsProps {
    onZoomIn: () => void;
    onZoomOut: () => void;
    onToggleLayer: () => void;
}

export const MapControls: React.FC<MapControlsProps> = ({
    onZoomIn,
    onZoomOut,
    onToggleLayer,
}) => {
    return (
        <View style={styles.mapControls}>
            {/* Zoom In */}
            <TouchableOpacity style={styles.controlButton} onPress={onZoomIn}>
                <MaterialIcons name="add" size={24} color="#333" />
            </TouchableOpacity>

            {/* Zoom Out */}
            <TouchableOpacity style={styles.controlButton} onPress={onZoomOut}>
                <MaterialIcons name="remove" size={24} color="#333" />
            </TouchableOpacity>

            {/* Layer Switcher */}
            <TouchableOpacity style={styles.controlButton} onPress={onToggleLayer}>
                <MaterialIcons name="layers" size={24} color="#333" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    mapControls: {
        position: 'absolute',
        left: 16,
        bottom: 132,
        gap: 12,
    },
    controlButton: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 3.84,
        elevation: 3,
    },
});
