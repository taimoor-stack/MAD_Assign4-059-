import React, { useEffect, useState } from "react";

import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import MapView, {
  Circle,
  Marker,
  Polyline,
} from "react-native-maps";

import * as Location from "expo-location";

export default function Home() {
  const [location, setLocation] = useState<any>(null);

  const [mapType, setMapType] = useState<
    "standard" | "satellite"
  >("standard");

  // ================= GET LOCATION =================

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    const permission =
      await Location.requestForegroundPermissionsAsync();

    if (permission.status !== "granted") {
      alert("Location Permission Denied");
      return;
    }

    const currentPosition =
      await Location.getCurrentPositionAsync({});

    setLocation(currentPosition.coords);
  };

  // ================= LOADING SCREEN =================

  if (!location) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563EB" />

        <Text style={styles.loadingText}>
          Loading Map...
        </Text>
      </View>
    );
  }

  // ================= MAP SCREEN =================

  return (
    <View style={styles.container}>
      {/* TOP INFO BOX */}

      <View style={styles.topCard}>
        <Text style={styles.title}>
          User Live GPS Location
        </Text>

        <Text style={styles.subtitle}>
          React Native Maps Assignment
        </Text>
      </View>

      {/* MAP */}

      <MapView
        style={styles.map}
        mapType={mapType}
        showsUserLocation={true}
        showsBuildings={true}
        showsTraffic={true}
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        }}
      >
        {/* MAIN MARKER */}

        <Marker
          coordinate={{
            latitude: location.latitude,
            longitude: location.longitude,
          }}
          title="You Are Here"
          description="Current Device Location"
        />

        {/* SECOND MARKER */}

        <Marker
          coordinate={{
            latitude: location.latitude + 0.004,
            longitude: location.longitude + 0.003,
          }}
          title="Shopping Mall"
          description="Nearby Place"
          pinColor="green"
        />

        {/* THIRD MARKER */}

        <Marker
          coordinate={{
            latitude: location.latitude - 0.003,
            longitude: location.longitude - 0.002,
          }}
          title="University"
          description="Education Area"
          pinColor="purple"
        />

        {/* CIRCLE */}

        <Circle
          center={{
            latitude: location.latitude,
            longitude: location.longitude,
          }}
          radius={500}
          strokeWidth={3}
          strokeColor="#2563EB"
          fillColor="rgba(37,99,235,0.2)"
        />

        {/* ROUTE LINE */}

        <Polyline
          coordinates={[
            {
              latitude: location.latitude,
              longitude: location.longitude,
            },

            {
              latitude: location.latitude + 0.003,
              longitude: location.longitude + 0.002,
            },

            {
              latitude: location.latitude + 0.005,
              longitude: location.longitude + 0.005,
            },
          ]}
          strokeWidth={5}
          strokeColor="red"
        />
      </MapView>

      {/* BOTTOM PANEL */}

      <View style={styles.bottomCard}>
        <Text style={styles.infoHeading}>
          Location Details
        </Text>

        <Text style={styles.infoText}>
          Latitude:
          {" "}
          {location.latitude.toFixed(5)}
        </Text>

        <Text style={styles.infoText}>
          Longitude:
          {" "}
          {location.longitude.toFixed(5)}
        </Text>

        <Text style={styles.infoText}>
          Current Map:
          {" "}
          {mapType.toUpperCase()}
        </Text>

        {/* BUTTONS */}

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => setMapType("standard")}
          >
            <Text style={styles.buttonText}>
              Standard
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => setMapType("satellite")}
          >
            <Text style={styles.buttonText}>
              Satellite
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

// ================= STYLES =================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E5E7EB",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
  },

  loadingText: {
    marginTop: 15,
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },

  topCard: {
    backgroundColor: "#111827",
    paddingTop: 18,
    paddingBottom: 18,
    alignItems: "center",
  },

  title: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#D1D5DB",
    marginTop: 4,
    fontSize: 14,
  },

  map: {
    width: "100%",
    height: "65%",
  },

  bottomCard: {
    backgroundColor: "white",
    margin: 15,
    borderRadius: 20,
    padding: 18,
    elevation: 6,
  },

  infoHeading: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 12,
  },

  infoText: {
    fontSize: 16,
    marginBottom: 8,
    color: "#374151",
  },

  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },

  button: {
    backgroundColor: "#2563EB",
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 10,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 15,
  },
});