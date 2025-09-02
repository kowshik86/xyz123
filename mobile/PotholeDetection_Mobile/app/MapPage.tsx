import React from "react";
import { StyleSheet, View, Text } from "react-native";
import MapView, { Marker, Callout, PROVIDER_GOOGLE } from "react-native-maps";

const MapPage = () => {
  const potholes = [
    {
      id: 1,
      title: "Big Pothole",
      description: "Near Hitech City Junction",
      latitude: 17.4504,
      longitude: 78.3803,
    },
    {
      id: 2,
      title: "Dangerous Pothole",
      description: "Beside Madhapur Metro",
      latitude: 17.4476,
      longitude: 78.3858,
    },
    {
      id: 3,
      title: "Medium Pothole",
      description: "Near IKEA Circle",
      latitude: 17.4435,
      longitude: 78.3852,
    },
  ];

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          latitude: 17.4504,
          longitude: 78.3803,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {potholes.map((pothole) => (
          <Marker
            key={pothole.id}
            coordinate={{
              latitude: pothole.latitude,
              longitude: pothole.longitude,
            }}
            title={pothole.title}
            description={pothole.description}
          >
            <Callout>
              <View style={styles.callout}>
                <Text style={styles.title}>{pothole.title}</Text>
                <Text style={styles.description}>{pothole.description}</Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: "100%",
    height: "100%",
  },
  callout: {
    width: 200,
    padding: 5,
  },
  title: {
    fontWeight: "bold",
    fontSize: 14,
    marginBottom: 3,
  },
  description: {
    fontSize: 12,
    color: "#555",
  },
});

export default MapPage;
