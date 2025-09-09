import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, View, Text, Platform, TouchableOpacity, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import { ArrowLeft } from "phosphor-react-native";
import axios from "axios";

// TypeScript declarations for Google Maps
declare global {
  interface Window {
    google: any;
  }
}

const MapPage = () => {
  const router = useRouter();
  const mapRef = useRef<HTMLDivElement>(null);
  const [potholes, setPotholes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch pothole data from API or local database
  useEffect(() => {
    const fetchPotholes = async () => {
      try {
        setLoading(true);
        
        // Try to fetch from API first
        try {
          const response = await axios.get("http://localhost:5000/api/report");
          if (response.data && response.data.length > 0) {
            // Transform API data to map format
            const transformedPotholes = response.data.map((report: any, index: number) => ({
              id: report.id || index + 1,
              title: `Pothole Report #${report.id || index + 1}`,
              description: report.description || "No description provided",
              location: report.location || "Location not specified",
              latitude: report.latitude || 17.4504, // Default to Hyderabad if no coordinates
              longitude: report.longitude || 78.3803,
              createdAt: report.createdAt,
              image: report.image
            }));
            setPotholes(transformedPotholes);
            return;
          }
        } catch (apiError) {
          console.log("API not available, using local data");
        }

        // Fallback to local data from db.json
        const localPotholes = [
          {
            id: "21b5",
            title: "Pothole Report #21b5",
            description: "Big pothole reported",
            location: "G9RW+FGF, Miyapur Road, Hyderabad, Telangana, 500118, India",
            latitude: 17.4504, // Approximate coordinates for Hyderabad
            longitude: 78.3803,
            createdAt: "2025-09-02T17:30:56.271Z"
          },
          {
            id: "8302", 
            title: "Pothole Report #8302",
            description: "Xhaje pothole reported",
            location: "G9QW+G9Q, Hyderabad, Telangana, 500090, India",
            latitude: 17.4476, // Approximate coordinates for Hyderabad
            longitude: 78.3858,
            createdAt: "2025-09-02T17:42:20.965Z"
          }
        ];
        setPotholes(localPotholes);
        
      } catch (error) {
        console.error("Error fetching potholes:", error);
        setError("Failed to load pothole data");
      } finally {
        setLoading(false);
      }
    };

    fetchPotholes();
  }, []);

  // Web-compatible map component
  const WebMapComponent = () => {
    useEffect(() => {
      if (Platform.OS === 'web' && mapRef.current && potholes.length > 0) {
        // Load Google Maps script
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyBFFySLluwJgKbebRHb7TsmXAVo8cOTfso&libraries=places`;
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);

        script.onload = () => {
          if (window.google && mapRef.current) {
            const map = new window.google.maps.Map(mapRef.current, {
              zoom: 13,
              center: { lat: 17.4504, lng: 78.3803 }
            });

            potholes.forEach(pothole => {
              const marker = new window.google.maps.Marker({
                position: { lat: pothole.latitude, lng: pothole.longitude },
                map: map,
                title: pothole.title
              });

              const infoWindow = new window.google.maps.InfoWindow({
                content: `
                  <div style="padding: 10px; max-width: 300px;">
                    <h3 style="margin: 0 0 8px 0; color: #333;">${pothole.title}</h3>
                    <p style="margin: 0 0 8px 0; color: #666;">${pothole.description}</p>
                    <p style="margin: 0 0 8px 0; font-size: 12px; color: #888;">Location: ${pothole.location}</p>
                    <p style="margin: 0; font-size: 12px; color: #888;">Reported: ${new Date(pothole.createdAt).toLocaleDateString()}</p>
                  </div>
                `
              });

              marker.addListener('click', () => {
                infoWindow.open(map, marker);
              });
            });
          }
        };

        return () => {
          // Cleanup
          if (document.head.contains(script)) {
            document.head.removeChild(script);
          }
        };
      }
    }, [potholes]);

    if (Platform.OS === 'web') {
      if (loading) {
        return (
          <div style={{ 
            width: '100%', 
            height: '100%',
            minHeight: '400px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#f5f5f5'
          }}>
            <Text style={styles.loadingText}>Loading pothole data...</Text>
          </div>
        );
      }

      if (error) {
        return (
          <div style={{ 
            width: '100%', 
            height: '100%',
            minHeight: '400px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#f5f5f5'
          }}>
            <Text style={styles.errorText}>{error}</Text>
          </div>
        );
      }

      return (
        <div 
          ref={mapRef} 
          style={{ 
            width: '100%', 
            height: '100%',
            minHeight: '400px'
          }} 
        />
      );
    }
    return null;
  };

  return (
    <View style={styles.container}>
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#fff" weight="bold" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pothole Map</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Map Content */}
      <View style={styles.mapContainer}>
        {Platform.OS === 'web' ? (
          <WebMapComponent />
        ) : (
          <View style={styles.map}>
            {loading ? (
              <Text style={styles.loadingText}>Loading pothole data...</Text>
            ) : error ? (
              <Text style={styles.errorText}>{error}</Text>
            ) : potholes.length > 0 ? (
              <>
                <Text style={styles.placeholder}>
                  Found {potholes.length} pothole reports
                </Text>
                <Text style={styles.subtitle}>
                  Native maps require a mobile device or emulator
                </Text>
                <Text style={styles.subtitle}>
                  Use the web version to view the map with pothole locations
                </Text>
              </>
            ) : (
              <>
                <Text style={styles.placeholder}>
                  No pothole reports found
                </Text>
                <Text style={styles.subtitle}>
                  Start reporting potholes to see them on the map
                </Text>
              </>
            )}
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FF6B35",
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
  headerSpacer: {
    width: 40,
    height: 40,
  },
  mapContainer: {
    flex: 1,
  },
  map: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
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
  placeholder: {
    textAlign: "center",
    fontSize: 16,
    color: "#666",
    fontWeight: "bold",
  },
  subtitle: {
    textAlign: "center",
    marginTop: 10,
    fontSize: 14,
    color: "#888",
    paddingHorizontal: 20,
  },
  loadingText: {
    textAlign: "center",
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
  },
  errorText: {
    textAlign: "center",
    fontSize: 16,
    color: "#dc3545",
    fontWeight: "500",
  },
});

export default MapPage;
