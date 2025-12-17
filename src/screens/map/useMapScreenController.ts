import { Camera } from '@rnmapbox/maps';
import * as Location from 'expo-location';
import { useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';

export interface MarkerData {
    id: string;
    coordinate: [number, number];
    price: string;
    title: string;
    address: string;
    images: string[];
    rating: number;
    area: number;
    amenities: string[];
    nearby: {
        school?: string;
        hospital?: string;
        metro?: string;
    };
};

// Predefined markers data (fallback if location not available)
const PREDEFINED_MARKERS: MarkerData[] = [
    {
        id: '1',
        coordinate: [-122.4194, 37.7749],
        price: '2.5 Million',
        title: 'Modern Apartment in Downtown',
        address: '123 Market St, San Francisco, CA',
        images: [
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1600596542815-2495db9dc2c3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
        ],
        rating: 4.5,
        area: 1200,
        amenities: ['Gym', 'Pool', 'Parking'],
        nearby: { school: '0.5 KM', hospital: '1.2 KM' }
    },
    {
        id: '2',
        coordinate: [-122.3931, 37.7955],
        price: '4.2 Million',
        title: 'Luxury Condo with Bay View',
        address: '456 Embarcadero, San Francisco, CA',
        images: [
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
        ],
        rating: 4.8,
        area: 1800,
        amenities: ['Concierge', 'Spa', 'Rooftop'],
        nearby: { school: '1.0 KM', hospital: '2.5 KM', metro: '0.2 KM' }
    },
    {
        id: '3',
        coordinate: [-122.4194, 37.8044],
        price: '3.8 Million',
        title: 'Victorian Home in Nob Hill',
        address: '789 California St, San Francisco, CA',
        images: [
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1170&auto=format&fit=crop&w=800&q=80'
        ],
        rating: 4.6,
        area: 2200,
        amenities: ['Garden', 'Fireplace', 'Garage'],
        nearby: { school: '0.3 KM', hospital: '0.8 KM' }
    },
];

export const useMapScreenController = () => {
    const [markers, setMarkers] = useState<MarkerData[]>(PREDEFINED_MARKERS);
    const [selectedMarker, setSelectedMarker] = useState<MarkerData | null>(null);

    const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
    const [mapStyle, setMapStyle] = useState<'standard' | 'satellite' | 'terrain'>('standard');
    const [currentZoom, setCurrentZoom] = useState(12);

    const [timeFilter, setTimeFilter] = useState<"yesterday" | "last3days" | "last7days" | "last3months">("last3days");
    const [typeFilter, setTypeFilter] = useState<"plots" | "deals">("deals");
    const [statusFilter, setStatusFilter] = useState<"rent" | "sale">("sale");
    const [localityFilter, setLocalityFilter] = useState<string>("")

    const cameraRef = useRef<Camera>(null);
    const lastMarkerSelectTime = useRef<number>(0);

    // Request location permission and generate dynamic markers
    useEffect(() => {
        (async () => {
            try {
                // Request location permission
                const { status } = await Location.requestForegroundPermissionsAsync();

                if (status !== 'granted') {
                    Alert.alert(
                        'Permission Denied',
                        'Location permission is required to show nearby markers. Using default markers instead.',
                        [{ text: 'OK' }]
                    );
                    return;
                }

                // Get user's current location
                const location = await Location.getCurrentPositionAsync({
                    accuracy: Location.Accuracy.Balanced,
                });

                const userCoord: [number, number] = [
                    location.coords.longitude,
                    location.coords.latitude,
                ];

                setUserLocation(userCoord);

                // Generate dynamic markers near user location
                const dynamicMarkers = generateMarkersNearLocation(userCoord);
                setMarkers(dynamicMarkers);

                // Focus camera on user location
                setTimeout(() => {
                    cameraRef.current?.setCamera({
                        centerCoordinate: userCoord,
                        zoomLevel: 12,
                        animationDuration: 1000,
                    });
                }, 500);

            } catch (error) {
                console.error('Error getting location:', error);
                Alert.alert(
                    'Location Error',
                    'Could not get your location. Using default markers.',
                    [{ text: 'OK' }]
                );
            }
        })();
    }, []);

    // Generate markers within ~1-2km radius of user location
    const generateMarkersNearLocation = (userCoord: [number, number]): MarkerData[] => {
        const [userLng, userLat] = userCoord;

        // Generate 5 random markers within ~1km radius
        return Array.from({ length: 5 }, (_, index) => {
            // Random offset in degrees (roughly 0.01 degree ≈ 1km)
            const offsetLng = (Math.random() - 0.5) * 0.02;
            const offsetLat = (Math.random() - 0.5) * 0.02;

            // Generate random price between 1.5M and 5M
            const priceValue = (Math.random() * 3.5 + 1.5).toFixed(1);

            // Random Image
            const availableImages = [
                'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1170&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
            ];

            // Pick 3 random images - simplified logic
            const startIndex = index % availableImages.length;
            const images = [
                availableImages[startIndex],
                availableImages[(startIndex + 1) % availableImages.length],
                availableImages[(startIndex + 2) % availableImages.length]
            ];

            return {
                id: `marker-${index}`,
                coordinate: [userLng + offsetLng, userLat + offsetLat],
                price: `${priceValue} Million`,
                title: `Property ${index + 1}`,
                address: `${100 + index} Random St, City`,
                images: images,
                rating: 4.0 + (index % 10) / 10,
                area: 1000 + index * 200,
                amenities: ['Gym', 'Pool'],
                nearby: { school: '1.0 KM', hospital: '2.0 KM' }
            };
        });
    };

    // Zoom in handler
    const handleZoomIn = () => {
        const newZoom = Math.min(currentZoom + 1, 20); // Max zoom level 20
        setCurrentZoom(newZoom);
        cameraRef.current?.setCamera({
            zoomLevel: newZoom,
            animationDuration: 300,
        });
    };

    // Zoom out handler
    const handleZoomOut = () => {
        const newZoom = Math.max(currentZoom - 1, 1); // Min zoom level 1
        setCurrentZoom(newZoom);
        cameraRef.current?.setCamera({
            zoomLevel: newZoom,
            animationDuration: 300,
        });
    };

    // Toggle map style
    const handleToggleMapStyle = () => {
        setMapStyle((prev) => {
            if (prev === 'standard') return 'satellite';
            if (prev === 'satellite') return 'terrain';
            return 'standard';
        });
    };

    // Get Mapbox style URL based on current style
    const getMapStyleURL = () => {
        switch (mapStyle) {
            case 'satellite':
                return 'mapbox://styles/mapbox/satellite-streets-v12';
            case 'terrain':
                return 'mapbox://styles/mapbox/outdoors-v12';
            default:
                return 'mapbox://styles/mapbox/streets-v12';
        }
    };

    // Handle camera changes (sync zoom level with gesture-based zoom)
    const handleCameraChanged = (state: any) => {
        if (state?.properties?.zoom !== undefined) {
            const zoom = Math.round(state.properties.zoom);
            if (Math.abs(zoom - currentZoom) > 0.5) {
                setCurrentZoom(zoom);
            }
        }
    };

    // Handle marker selection - updates timestamp to prevent map press conflict
    const handleMarkerSelect = (marker: MarkerData) => {
        lastMarkerSelectTime.current = Date.now();
        setSelectedMarker(marker);
    };

    // Handle map press - ignores if marker was just selected
    const handleMapPress = () => {
        const now = Date.now();
        // If a marker was selected recently (e.g. within 500ms), ignore the map press
        if (now - lastMarkerSelectTime.current < 500) {
            return;
        }
        setSelectedMarker(null);
    };

    return {
        markers,
        userLocation,
        cameraRef,
        mapStyle,
        currentZoom,
        handleZoomIn,
        handleZoomOut,
        timeFilter,
        setTimeFilter,
        typeFilter,
        setTypeFilter,
        statusFilter,
        setStatusFilter,
        localityFilter,
        setLocalityFilter,
        handleToggleMapStyle,
        handleCameraChanged,
        getMapStyleURL,
        selectedMarker,
        setSelectedMarker, // Kept for sheet close
        handleMarkerSelect,
        handleMapPress,
    };
};
