//ProfilePage.tsx
import React, { useState } from "react";
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView, 
  Dimensions,
  Image,
  Alert,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { 
  User, 
  Envelope, 
  MapPin, 
  Calendar, 
  Trophy, 
  ChartBar, 
  Gear, 
  SignOut,
  Camera,
  Shield,
  Star,
  Target,
  Clock,
  TrendUp
} from "phosphor-react-native";

const { width } = Dimensions.get("window");

export default function ProfilePage() {
  const router = useRouter();
  const { name, email } = useLocalSearchParams();
  
  // Edit Profile Modal State
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editForm, setEditForm] = useState({
    name: Array.isArray(name) ? name[0] : name || "",
    email: Array.isArray(email) ? email[0] : email || "",
    location: "Location not set",
    phone: "",
    bio: ""
  });
  
  // User data from registration/login - using actual user data
  // TODO: In production, fetch this data from API based on user ID
  const [userStats] = useState({
    totalReports: 0, // Will be fetched from API in real implementation
    completedReports: 0,
    pendingReports: 0,
    rewardPoints: 0,
    level: 1,
    experiencePoints: 0,
    joinDate: new Date().toISOString().split('T')[0], // Today's date for new users
    lastActive: new Date().toISOString().split('T')[0],
    location: "Location not set" // Will be updated when user sets location
  });

  const [achievements] = useState([
    { id: 1, title: "First Report", description: "Submit your first pothole report", earned: false, date: null },
    { id: 2, title: "Road Warrior", description: "Submit 10 reports", earned: false, date: null },
    { id: 3, title: "Community Helper", description: "Help fix 5 potholes", earned: false, date: null },
    { id: 4, title: "Super Contributor", description: "Submit 50 reports", earned: false, date: null },
    { id: 5, title: "Local Hero", description: "Become top contributor in your area", earned: false, date: null }
  ]);

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Logout", style: "destructive", onPress: () => router.push("/Login") }
      ]
    );
  };

  const handleEditProfile = () => {
    setEditForm({
      name: Array.isArray(name) ? name[0] : name || "",
      email: Array.isArray(email) ? email[0] : email || "",
      location: userStats.location,
      phone: "",
      bio: ""
    });
    setEditModalVisible(true);
  };

  const handleSaveProfile = () => {
    // TODO: In production, save to API
    Alert.alert("Success", "Profile updated successfully!");
    setEditModalVisible(false);
  };

  const handleCancelEdit = () => {
    setEditModalVisible(false);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Section */}
      <LinearGradient
        colors={['#FF6B35', '#F7931E']}
        style={styles.header}
      >
        <View style={styles.profileImageContainer}>
          <View style={styles.profileImage}>
            <User size={60} color="#fff" weight="fill" />
          </View>
          <TouchableOpacity style={styles.cameraButton} onPress={handleEditProfile}>
            <Camera size={16} color="#fff" weight="fill" />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.userName}>{name || "User"}</Text>
        <Text style={styles.userEmail}>{email || "user@example.com"}</Text>
        <Text style={styles.userLevel}>
          Level {userStats.level} • {userStats.rewardPoints} points
          {userStats.totalReports === 0 && " • Welcome!"}
        </Text>
      </LinearGradient>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <ChartBar size={24} color="#FF6B35" weight="fill" />
          <Text style={styles.statNumber}>{userStats.totalReports}</Text>
          <Text style={styles.statLabel}>Total Reports</Text>
        </View>
        
        <View style={styles.statCard}>
          <Target size={24} color="#4CAF50" weight="fill" />
          <Text style={styles.statNumber}>{userStats.completedReports}</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
        
        <View style={styles.statCard}>
          <Clock size={24} color="#FF9800" weight="fill" />
          <Text style={styles.statNumber}>{userStats.pendingReports}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
      </View>

      {/* User Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Personal Information</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <User size={20} color="#666" weight="fill" />
            <Text style={styles.infoLabel}>Full Name</Text>
            <Text style={styles.infoValue}>{name || "Not Provided"}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Envelope size={20} color="#666" weight="fill" />
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>{email || "Not Provided"}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <MapPin size={20} color="#666" weight="fill" />
            <Text style={styles.infoLabel}>Location</Text>
            <Text style={styles.infoValue}>{userStats.location}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Calendar size={20} color="#666" weight="fill" />
            <Text style={styles.infoLabel}>Member Since</Text>
            <Text style={styles.infoValue}>{new Date(userStats.joinDate).toLocaleDateString()}</Text>
          </View>
        </View>
      </View>

      {/* Progress Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Progress & Rewards</Text>
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Experience Points</Text>
            <Text style={styles.progressValue}>{userStats.experiencePoints}/1000</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${Math.max((userStats.experiencePoints / 1000) * 100, 2)}%` }]} />
          </View>
          <Text style={styles.progressText}>
            {userStats.experiencePoints === 0 
              ? "Start reporting potholes to earn experience points!" 
              : `Next level in ${1000 - userStats.experiencePoints} points`
            }
          </Text>
        </View>
      </View>

      {/* Achievements Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Achievements</Text>
        {achievements.map((achievement) => (
          <View key={achievement.id} style={[
            styles.achievementCard,
            achievement.earned ? styles.achievementEarned : styles.achievementLocked
          ]}>
            <View style={styles.achievementIcon}>
              <Trophy size={24} color={achievement.earned ? "#FFD700" : "#666"} weight="fill" />
            </View>
            <View style={styles.achievementContent}>
              <Text style={[
                styles.achievementTitle,
                achievement.earned ? styles.achievementTitleEarned : styles.achievementTitleLocked
              ]}>
                {achievement.title}
              </Text>
              <Text style={styles.achievementDescription}>{achievement.description}</Text>
              {achievement.earned && achievement.date && (
                <Text style={styles.achievementDate}>Earned on {new Date(achievement.date).toLocaleDateString()}</Text>
              )}
            </View>
          </View>
        ))}
      </View>

      {/* Action Buttons */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Actions</Text>
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton} onPress={handleEditProfile}>
            <Gear size={20} color="#fff" weight="fill" />
            <Text style={styles.actionButtonText}>Edit Profile</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton} onPress={() => router.push("/MapPage")}>
            <MapPin size={20} color="#fff" weight="fill" />
            <Text style={styles.actionButtonText}>View Map</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton} onPress={() => router.push("/ReportPothole")}>
            <Target size={20} color="#fff" weight="fill" />
            <Text style={styles.actionButtonText}>Report Pothole</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <SignOut size={20} color="#fff" weight="fill" />
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>

      {/* Back to Home */}
      <TouchableOpacity style={styles.homeButton} onPress={() => router.push("/LandingPage")}>
        <Text style={styles.homeButtonText}>🏠 Back to Homepage</Text>
      </TouchableOpacity>

      {/* Edit Profile Modal */}
      <Modal
        visible={editModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={handleCancelEdit}
      >
        <View style={styles.modalOverlay}>
          <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.modalContainer}
          >
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Edit Profile</Text>
              
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Full Name</Text>
                  <TextInput
                    style={styles.textInput}
                    value={editForm.name}
                    onChangeText={(text) => setEditForm({...editForm, name: text})}
                    placeholder="Enter your full name"
                    placeholderTextColor="#999"
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Email</Text>
                  <TextInput
                    style={styles.textInput}
                    value={editForm.email}
                    onChangeText={(text) => setEditForm({...editForm, email: text})}
                    placeholder="Enter your email"
                    placeholderTextColor="#999"
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Location</Text>
                  <TextInput
                    style={styles.textInput}
                    value={editForm.location}
                    onChangeText={(text) => setEditForm({...editForm, location: text})}
                    placeholder="Enter your location"
                    placeholderTextColor="#999"
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Phone Number</Text>
                  <TextInput
                    style={styles.textInput}
                    value={editForm.phone}
                    onChangeText={(text) => setEditForm({...editForm, phone: text})}
                    placeholder="Enter your phone number"
                    placeholderTextColor="#999"
                    keyboardType="phone-pad"
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Bio</Text>
                  <TextInput
                    style={[styles.textInput, styles.textArea]}
                    value={editForm.bio}
                    onChangeText={(text) => setEditForm({...editForm, bio: text})}
                    placeholder="Tell us about yourself..."
                    placeholderTextColor="#999"
                    multiline
                    numberOfLines={3}
                  />
                </View>
              </ScrollView>

              <View style={styles.modalButtons}>
                <TouchableOpacity style={styles.cancelButton} onPress={handleCancelEdit}>
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.saveButton} onPress={handleSaveProfile}>
                  <Text style={styles.saveButtonText}>Save Changes</Text>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
    </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  
  // Header Styles
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  profileImageContainer: {
    position: "relative",
    marginBottom: 15,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "rgba(255,255,255,0.3)",
  },
  cameraButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#FF6B35",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  userName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: "rgba(255,255,255,0.8)",
    marginBottom: 10,
  },
  userLevel: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    fontWeight: "600",
  },

  // Stats Container
  statsContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginTop: -20,
    marginBottom: 20,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },

  // Section Styles
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },

  // Info Card
  infoCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  infoLabel: {
    fontSize: 16,
    color: "#666",
    marginLeft: 12,
    flex: 1,
  },
  infoValue: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },

  // Progress Card
  progressCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  progressValue: {
    fontSize: 16,
    color: "#FF6B35",
    fontWeight: "bold",
  },
  progressBar: {
    height: 8,
    backgroundColor: "#f0f0f0",
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#FF6B35",
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: "#666",
  },

  // Achievement Styles
  achievementCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  achievementEarned: {
    borderLeftWidth: 4,
    borderLeftColor: "#4CAF50",
  },
  achievementLocked: {
    opacity: 0.6,
  },
  achievementIcon: {
    marginRight: 15,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  achievementTitleEarned: {
    color: "#333",
  },
  achievementTitleLocked: {
    color: "#999",
  },
  achievementDescription: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  achievementDate: {
    fontSize: 12,
    color: "#4CAF50",
    fontWeight: "500",
  },

  // Action Buttons
  actionButtons: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  actionButton: {
    flex: 1,
    minWidth: (width - 60) / 3,
    backgroundColor: "#FF6B35",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginBottom: 10,
  },
  actionButtonText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 8,
    fontSize: 14,
  },

  // Logout Button
  logoutButton: {
    backgroundColor: "#dc3545",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    marginHorizontal: 20,
    borderRadius: 12,
    marginBottom: 10,
  },
  logoutButtonText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 8,
    fontSize: 16,
  },

  // Home Button
  homeButton: {
    backgroundColor: "#6c757d",
    paddingVertical: 15,
    marginHorizontal: 20,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 30,
  },
  homeButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "90%",
    maxHeight: "80%",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    maxHeight: "100%",
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    color: "#333",
    backgroundColor: "#f9f9f9",
  },
  textArea: {
    height: 80,
    textAlignVertical: "top",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    gap: 15,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  cancelButtonText: {
    color: "#666",
    fontWeight: "600",
    fontSize: 16,
  },
  saveButton: {
    flex: 1,
    backgroundColor: "#FF6B35",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});