import { useEffect, useState } from 'react';
import Geolocation from '@react-native-community/geolocation';
import { PermissionsAndroid, Platform } from 'react-native';

type LocationCoordinate = {
  latitude: number;
  longitude: number;
};

type LocationRegion = LocationCoordinate & {
  latitudeDelta: number;
  longitudeDelta: number;
};

const DEFAULT_REGION: LocationRegion = {
  latitude: 37.78825,
  longitude: -122.4324,
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};

function useGetLocationData() {
  const [region, setRegion] = useState<LocationRegion>(DEFAULT_REGION);
  const [currentLocation, setCurrentLocation] =
    useState<LocationCoordinate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getPermission = async () => {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );

        return granted === PermissionsAndroid.RESULTS.GRANTED;
      }

      Geolocation.requestAuthorization();
      return true;
    };

    const loadCurrentLocation = async () => {
      setError(null);
      const hasPermission = await getPermission();

      if (!hasPermission) {
        setError('Location permission denied');
        setLoading(false);
        return;
      }

      Geolocation.getCurrentPosition(
        position => {
          const nextLocation = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          };

          setCurrentLocation(nextLocation);
          setRegion({
            ...nextLocation,
            latitudeDelta: DEFAULT_REGION.latitudeDelta,
            longitudeDelta: DEFAULT_REGION.longitudeDelta,
          });
          setLoading(false);
        },
        locationError => {
          setError(locationError.message);
          setLoading(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 10000,
        },
      );
    };

    loadCurrentLocation();
  }, []);

  return {
    currentLocation,
    error,
    loading,
    region,
    setRegion,
  };
}

export default useGetLocationData;
