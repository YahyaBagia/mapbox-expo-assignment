import { FilterChip } from '@/src/components/map/FilterChip';
import { MapControls } from '@/src/components/map/MapControls';
import { PropertyDetailsSheet } from '@/src/components/map/PropertyDetailsSheet';
import { ToggleGroup } from '@/src/components/map/ToggleGroup';
import ScreenWrapper from '@/src/components/ScreenWrapper';
import { Colors } from '@/src/constants/Colors';
import { MaterialIcons } from '@expo/vector-icons';
import { Camera, MapView, PointAnnotation } from '@rnmapbox/maps';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useMapScreenController } from './useMapScreenController';

export const MapScreen = () => {
    const {
        markers,
        userLocation,
        cameraRef,
        handleZoomIn,
        handleZoomOut,
        timeFilter,
        setTimeFilter,
        typeFilter,
        setTypeFilter,
        statusFilter,
        setStatusFilter,
        localityFilter,
        handleToggleMapStyle,
        handleCameraChanged,
        getMapStyleURL,
        selectedMarker,
        setSelectedMarker,
        handleMarkerSelect,
        handleMapPress,
    } = useMapScreenController();

    return (
        <ScreenWrapper>
            <View style={styles.container}>
                <MapView
                    style={styles.map}
                    styleURL={getMapStyleURL()}
                    onCameraChanged={handleCameraChanged}
                    onPress={handleMapPress} // Deselect with timestamp check
                >
                    <Camera
                        ref={cameraRef}
                        zoomLevel={12}
                        centerCoordinate={userLocation || [-122.4194, 37.7749]}
                        animationMode="flyTo"
                        animationDuration={1000}
                    />

                    {/* Render markers */}
                    {markers.map((marker) => (
                        <PointAnnotation
                            key={marker.id}
                            id={marker.id}
                            coordinate={marker.coordinate}
                            onSelected={() => handleMarkerSelect(marker)}
                        >
                            <View style={styles.markerContainer}>
                                <View style={styles.priceBadge}>
                                    <Text style={styles.priceText}>{marker.price}</Text>
                                </View>
                            </View>
                        </PointAnnotation>
                    ))}

                    {/* Show user location marker if available */}
                    {userLocation && (
                        <PointAnnotation
                            key="user-location"
                            id="user-location"
                            coordinate={userLocation}
                        >
                            <View style={styles.userMarker}>
                                <Text style={styles.userMarkerText}>📌</Text>
                            </View>
                        </PointAnnotation>
                    )}
                </MapView>

                {/* Filter Section */}
                <View style={styles.filterContainer}>
                    {/* Top Row: Location, Status, Type, Menu */}
                    <View style={styles.filterTopRow}>
                        {/* Location Dropdown */}
                        <TouchableOpacity style={styles.locationButton}>
                            <MaterialIcons name="keyboard-arrow-down" size={24} color={Colors.text.primary} />
                            <Text style={styles.locationText}>{localityFilter || 'Riyadh'}</Text>
                        </TouchableOpacity>

                        {/* Rent/Sale Toggle */}
                        <ToggleGroup
                            options={[
                                { label: 'Rent', value: 'rent' },
                                { label: 'Sale', value: 'sale' },
                            ]}
                            selectedValue={statusFilter}
                            onSelect={setStatusFilter}
                        />

                        {/* Plots/Deals Toggle */}
                        <ToggleGroup
                            options={[
                                { label: 'Plots', value: 'plots' },
                                { label: 'Deals', value: 'deals' },
                            ]}
                            selectedValue={typeFilter}
                            onSelect={setTypeFilter}
                        />

                        {/* Menu Button */}
                        <TouchableOpacity style={styles.menuButton}>
                            <MaterialIcons name="menu" size={24} color={Colors.text.primary} />
                        </TouchableOpacity>
                    </View>

                    {/* Bottom Row: Time Filters - Wrapped */}
                    <View style={styles.filterWrapContainer}>
                        <View style={styles.filterLabelContainer}>
                            <MaterialIcons name="schedule" size={16} color={Colors.text.secondary} style={{ marginRight: 6 }} />
                            <Text style={styles.filterLabelText}>
                                Time Listed
                            </Text>
                        </View>
                        {[
                            { label: 'Last 3 months', value: 'last3months' },
                            { label: 'Last 7 days', value: 'last7days' },
                            { label: 'Last 3 days', value: 'last3days' },
                            { label: 'Last 24 hours', value: 'yesterday' },
                        ].map((item) => (
                            <FilterChip
                                key={item.value}
                                label={item.label}
                                value={item.value}
                                isActive={timeFilter === item.value}
                                onPress={() => setTimeFilter(item.value as any)}
                            />
                        ))}
                    </View>
                </View>

                {/* Map Controls */}
                <MapControls
                    onZoomIn={handleZoomIn}
                    onZoomOut={handleZoomOut}
                    onToggleLayer={handleToggleMapStyle}
                />

                {/* Property Details Bottom Sheet - Needs high zIndex to cover filters */}
                <View style={{ zIndex: 10, position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'box-none' }}>
                    <PropertyDetailsSheet
                        marker={selectedMarker}
                        onClose={() => setSelectedMarker(null)}
                    />
                </View>
            </View>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        flex: 1,
    },
    markerContainer: {
        alignItems: 'center',
    },
    priceBadge: {
        backgroundColor: Colors.primary,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    priceText: {
        color: Colors.text.white,
        fontSize: 14,
        fontWeight: '600',
    },
    userMarker: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.secondary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: Colors.text.white,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 6,
    },
    userMarkerText: {
        fontSize: 24,
    },
    filterContainer: {
        position: 'absolute',
        top: 50,
        left: 0,
        right: 0,
        paddingHorizontal: 16,
        zIndex: 1,
    },
    filterTopRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    locationButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.overlay,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 12,
        gap: 4,
    },
    locationText: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.text.primary,
    },
    menuButton: {
        backgroundColor: Colors.overlay,
        padding: 8,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    filterWrapContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    filterLabelContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.filterBackground,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 12,
        justifyContent: 'center',
        marginRight: 4,
    },
    filterLabelText: {
        fontSize: 13,
        fontWeight: '600',
        color: Colors.text.dark,
    },
});

