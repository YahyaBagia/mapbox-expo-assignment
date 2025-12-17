import { MaterialIcons } from '@expo/vector-icons';
import BottomSheet, { BottomSheetBackdrop, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Dimensions, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MarkerData } from '../../screens/map/useMapScreenController';

interface PropertyDetailsSheetProps {
    marker: MarkerData | null;
    onClose: () => void;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const PropertyDetailsSheet: React.FC<PropertyDetailsSheetProps> = ({ marker, onClose }) => {
    const bottomSheetRef = useRef<BottomSheet>(null);
    const snapPoints = useMemo(() => ['90%'], []);
    const [activeIndex, setActiveIndex] = useState(0);

    const renderBackdrop = useCallback(
        (props: any) => (
            <BottomSheetBackdrop
                {...props}
                appearsOnIndex={0}
                disappearsOnIndex={-1}
            />
        ),
        []
    );

    useEffect(() => {
        if (marker) {
            bottomSheetRef.current?.expand();
            setActiveIndex(0); // Reset slider when opening new marker
        } else {
            bottomSheetRef.current?.close();
        }
    }, [marker]);

    const handleScroll = (event: any) => {
        const slideSize = event.nativeEvent.layoutMeasurement.width;
        const index = event.nativeEvent.contentOffset.x / slideSize;
        const roundIndex = Math.round(index);
        setActiveIndex(roundIndex);
    };

    if (!marker) return null;

    return (
        <BottomSheet
            ref={bottomSheetRef}
            snapPoints={snapPoints}
            enableDynamicSizing={false}
            index={-1}
            enablePanDownToClose
            onClose={onClose}
            backdropComponent={renderBackdrop}
            backgroundStyle={styles.bottomSheetBackground}
            handleIndicatorStyle={styles.handleIndicator}
            style={styles.sheetContainer} // Use generic style here, Z-Index fixed in MapScreen
        >
            <BottomSheetScrollView contentContainerStyle={styles.contentContainer}>
                {/* Image Slider */}
                <View style={styles.sliderContainer}>
                    <FlatList
                        data={marker.images}
                        keyExtractor={(_, index) => index.toString()}
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        onMomentumScrollEnd={handleScroll}
                        renderItem={({ item }) => (
                            <Image source={{ uri: item }} style={styles.sliderImage} />
                        )}
                    />
                    {/* Pagination Dots */}
                    <View style={styles.paginationContainer}>
                        {marker.images.map((_, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.paginationDot,
                                    index === activeIndex ? styles.paginationDotActive : styles.paginationDotInactive
                                ]}
                            />
                        ))}
                    </View>
                </View>

                {/* Header Section */}
                <View style={styles.headerSection}>
                    <Text style={styles.priceText}>{marker.price}</Text>
                    <Text style={styles.titleText}>{marker.title}</Text>
                    <View style={styles.addressRow}>
                        <MaterialIcons name="location-pin" size={16} color="#666" />
                        <Text style={styles.addressText}>{marker.address}</Text>
                    </View>
                </View>

                {/* Divider */}
                <View style={styles.divider} />

                {/* Key Features */}
                <View style={styles.featuresRow}>
                    <View style={styles.featureItem}>
                        <MaterialIcons name="square-foot" size={24} color="#2E3B6F" />
                        <Text style={styles.featureValue}>{marker.area} sqft</Text>
                        <Text style={styles.featureLabel}>Area</Text>
                    </View>
                    <View style={[styles.featureItem, styles.featureBorder]}>
                        <MaterialIcons name="star" size={24} color="#FFD700" />
                        <Text style={styles.featureValue}>{marker.rating}</Text>
                        <Text style={styles.featureLabel}>Rating</Text>
                    </View>
                    <View style={styles.featureItem}>
                        <MaterialIcons name="apartment" size={24} color="#2E3B6F" />
                        <Text style={styles.featureValue}>{marker.amenities.length}</Text>
                        <Text style={styles.featureLabel}>Amenities</Text>
                    </View>
                </View>

                {/* Divider */}
                <View style={styles.divider} />

                {/* Amenities Section */}
                <Text style={styles.sectionTitle}>Amenities</Text>
                <View style={styles.chipsContainer}>
                    {marker.amenities.map((amenity, index) => (
                        <View key={index} style={styles.amenityChip}>
                            <Text style={styles.amenityText}>{amenity}</Text>
                        </View>
                    ))}
                </View>

                {/* Nearby Section */}
                <Text style={styles.sectionTitle}>Nearby Locations</Text>
                <View style={styles.nearbyContainer}>
                    {marker.nearby.school && (
                        <View style={styles.nearbyItem}>
                            <MaterialIcons name="school" size={20} color="#666" />
                            <Text style={styles.nearbyText}>School: {marker.nearby.school}</Text>
                        </View>
                    )}
                    {marker.nearby.hospital && (
                        <View style={styles.nearbyItem}>
                            <MaterialIcons name="local-hospital" size={20} color="#666" />
                            <Text style={styles.nearbyText}>Hospital: {marker.nearby.hospital}</Text>
                        </View>
                    )}
                    {marker.nearby.metro && (
                        <View style={styles.nearbyItem}>
                            <MaterialIcons name="train" size={20} color="#666" />
                            <Text style={styles.nearbyText}>Metro: {marker.nearby.metro}</Text>
                        </View>
                    )}
                </View>

                {/* Action Buttons */}
                <View style={styles.actionButtonsContainer}>
                    <TouchableOpacity
                        style={styles.primaryButton}
                        onPress={() => Alert.alert("Success", "Developer has been contacted.")}
                    >
                        <Text style={styles.primaryButtonText}>Contact Developer</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.secondaryButton}
                        onPress={() => Alert.alert("Request Received", "We will call you back shortly.")}
                    >
                        <Text style={styles.secondaryButtonText}>Get Callback</Text>
                    </TouchableOpacity>
                </View>

                {/* Spacer for bottom safe area */}
                <View style={{ height: 40 }} />
            </BottomSheetScrollView>
        </BottomSheet>
    );
};

const styles = StyleSheet.create({
    contentContainer: {
        paddingHorizontal: 16,
    },
    bottomSheetBackground: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: -4,
        },
        shadowOpacity: 0.25, // Increased shadow opacity
        shadowRadius: 8, // Increased shadow radius
        elevation: 10, // Increased elevation for Android
    },
    handleIndicator: {
        backgroundColor: '#DDDDDD',
        width: 40,
    },
    sheetContainer: {
        zIndex: 999, // Ensure it sits on top if zIndex is respected (mostly for absolute siblings)
    },
    sliderContainer: {
        marginBottom: 16,
        alignItems: 'center',
    },
    sliderImage: {
        width: SCREEN_WIDTH - 32, // Full width minus padding
        height: 200,
        borderRadius: 16,
        marginRight: 0, // No margin right since we are paging
    },
    paginationContainer: {
        flexDirection: 'row',
        position: 'absolute',
        bottom: 12,
        alignSelf: 'center',
    },
    paginationDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginHorizontal: 4,
    },
    paginationDotActive: {
        backgroundColor: '#FFFFFF',
    },
    paginationDotInactive: {
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
    },
    headerSection: {
        marginBottom: 16,
    },
    priceText: {
        fontSize: 24,
        fontWeight: '700',
        color: '#2E3B6F',
        marginBottom: 4,
    },
    titleText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    addressRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    addressText: {
        fontSize: 14,
        color: '#666',
    },
    divider: {
        height: 1,
        backgroundColor: '#EEEEEE',
        marginVertical: 16,
    },
    featuresRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 8,
    },
    featureItem: {
        alignItems: 'center',
        flex: 1,
    },
    featureBorder: {
        borderLeftWidth: 1,
        borderRightWidth: 1,
        borderColor: '#EEEEEE',
    },
    featureValue: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginTop: 4,
    },
    featureLabel: {
        fontSize: 12,
        color: '#888',
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 12,
        marginTop: 8,
    },
    chipsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    amenityChip: {
        backgroundColor: '#F5F7FA',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E8EEF9',
    },
    amenityText: {
        fontSize: 13,
        color: '#555',
    },
    nearbyContainer: {
        gap: 8,
    },
    nearbyItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    nearbyText: {
        fontSize: 14,
        color: '#555',
    },
    actionButtonsContainer: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 24,
    },
    primaryButton: {
        flex: 1,
        backgroundColor: '#2E3B6F',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    secondaryButton: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#2E3B6F',
    },
    secondaryButtonText: {
        color: '#2E3B6F',
        fontSize: 16,
        fontWeight: '600',
    },
});
