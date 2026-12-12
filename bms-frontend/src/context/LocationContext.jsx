import { createContext, useContext, useEffect, useState } from "react";

// `undefined` lets the custom hook detect when no provider is present.
const LocationContext = createContext(undefined);

export const LocationProvider = ({ children }) => {
  // Shared values consumed by components such as the header.
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Prevent an unfinished request from updating state after unmounting.
    let ignoreResult = false;

    // Convert latitude and longitude into a readable place name.
    const fetchLocationData = async (latitude, longitude) => {
      try {
        // URLSearchParams safely builds the reverse-geocoding query string.
        const params = new URLSearchParams({
          lat: latitude.toString(),
          lon: longitude.toString(),
          format: "json",
          addressdetails: "1",
        });
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?${params}`,
        );

        if (!response.ok) {
          throw new Error(`Unable to fetch location (${response.status})`);
        }

        const data = await response.json();
        const address = data?.address;

        // Different regions may be returned as a city, town, village, or state.
        const userLocation =
          address?.city ??
          address?.town ??
          address?.village ??
          address?.municipality ??
          address?.state;

        if (!userLocation) {
          throw new Error("No city was found for your current location");
        }

        if (!ignoreResult) {
          setLocation(userLocation);
        }
      } catch (requestError) {
        if (!ignoreResult) {
          setError(requestError);
        }
      } finally {
        if (!ignoreResult) {
          setLoading(false);
        }
      }
    };

    // Stop early when the browser does not provide the Geolocation API.
    if (!navigator.geolocation) {
      setError(new Error("Geolocation is not supported by this browser"));
      setLoading(false);
      return undefined;
    }

    // Ask for the device coordinates, then reverse-geocode them.
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        fetchLocationData(coords.latitude, coords.longitude);
      },
      (geolocationError) => {
        if (!ignoreResult) {
          setError(geolocationError);
          setLoading(false);
        }
      },
    );

    // Ignore late geolocation or network results after the provider unmounts.
    return () => {
      ignoreResult = true;
    };
  }, []);

  return (
    <LocationContext.Provider value={{ location, loading, error }}>
      {children}
    </LocationContext.Provider>
  );
};

// Components use this hook to read the current location request state.
// Context modules intentionally export both a provider component and a hook.
// eslint-disable-next-line react-refresh/only-export-components
export const useLocation = () => {
  const context = useContext(LocationContext);

  if (context === undefined) {
    throw new Error("useLocation must be used inside a LocationProvider");
  }

  return context;
};
