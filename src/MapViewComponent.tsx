import React, { useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  View,
  StyleSheet,
  Dimensions,
  Text,
} from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';
import useGetLocationData from './hook/useGetLocationData';

const MapViewComponent = () => {
  const mapRef = useRef<MapView>(null);
  const hasCenteredOnUserRef = useRef(false);
  const { currentLocation, error, loading, region } = useGetLocationData();

  useEffect(() => {
    if (!currentLocation || !mapRef.current || hasCenteredOnUserRef.current) {
      return;
    }

    hasCenteredOnUserRef.current = true;
    mapRef.current.animateToRegion(region, 300);
  }, [currentLocation, region]);

  console.log('currentLocation', JSON.stringify(currentLocation, null, 2));
  console.log('region', JSON.stringify(region, null, 2));

  return (
    <View style={styles.container}>
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#135416" />
        </View>
      ) : null}
      {error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}
      <MapView ref={mapRef} style={styles.map} initialRegion={region}>
        {currentLocation ? (
          <Marker coordinate={currentLocation}>
            <Callout>
              <View style={styles.callout}>
                <Text style={styles.calloutText}>Your current location</Text>
                <Text style={styles.closeText}>×</Text>
              </View>
            </Callout>
          </Marker>
        ) : null}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loaderContainer: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    zIndex: 1,
  },
  map: {
    width: Dimensions.get('window').width,
    height: '100%',
  },
  errorContainer: {
    position: 'absolute',
    top: 56,
    left: 16,
    right: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#8B1E1E',
    zIndex: 2,
  },
  errorText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  callout: {
    width: 200,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  calloutText: {
    fontSize: 14,
    color: '#000',
  },
  closeText: {
    fontSize: 18,
    color: '#000',
    fontWeight: 'bold',
  },
});

export default MapViewComponent;
