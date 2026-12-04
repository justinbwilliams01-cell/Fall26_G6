
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const events = [
  {
    id: 1,
    title: 'Campus Career Workshop',
    date: 'December 7, 2026',
    location: 'Student Center',
    description:
      'Learn resume writing, interview preparation, and career planning.',
  },
  {
    id: 2,
    title: 'Student Organization Meeting',
    date: 'December 9, 2026',
    location: 'Campus Library',
    description:
      'Meet student organization leaders and learn about campus activities.',
  },
  {
    id: 3,
    title: 'End of Semester Celebration',
    date: 'December 11, 2026',
    location: 'University Commons',
    description:
      'Celebrate the end of the semester with fellow students.',
  },
];

export default function HomeScreen() {
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null);
  const [reminders, setReminders] = useState<number[]>([]);

  const toggleReminder = (id: number) => {
    setReminders((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.logo}>CampusConnect</Text>
          <Text style={styles.subtitle}>
            Stay Connected. Stay Informed.
          </Text>
        </View>

        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeTitle}>
            Welcome to CampusConnect!
          </Text>
          <Text style={styles.welcomeText}>
            Discover campus events, stay updated, and
            never miss an important activity.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          Upcoming Campus Events
        </Text>

        {events.map((event) => (
          <View key={event.id} style={styles.eventCard}>
            <Text style={styles.eventTitle}>{event.title}</Text>
            <Text style={styles.eventInfo}>
              Date: {event.date}
            </Text>
            <Text style={styles.eventInfo}>
              Location: {event.location}
            </Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() =>
                setSelectedEvent(
                  selectedEvent === event.id ? null : event.id
                )
              }
            >
              <Text style={styles.buttonText}>
                {selectedEvent === event.id
                  ? 'Hide Details'
                  : 'View Event Details'}
              </Text>
            </TouchableOpacity>

            {selectedEvent === event.id && (
              <View style={styles.details}>
                <Text style={styles.detailText}>
                  {event.description}
                </Text>
              </View>
            )}

            <TouchableOpacity
              style={[
                styles.reminderButton,
                reminders.includes(event.id) &&
                  styles.reminderActive,
              ]}
              onPress={() => toggleReminder(event.id)}
            >
              <Text style={styles.buttonText}>
                {reminders.includes(event.id)
                  ? 'Reminder Added - Remove'
                  : 'Add Event Reminder'}
              </Text>
            </TouchableOpacity>
          </View>
        ))}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            CampusConnect | Software Engineering Project 5
          </Text>
          <Text style={styles.footerText}>
            Albany State University
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
  },
  content: {
    padding: 20,
    paddingBottom: 50,
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
  },
  header: {
    backgroundColor: '#153B75',
    padding: 28,
    borderRadius: 15,
    marginBottom: 20,
  },
  logo: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    color: '#DCE8FA',
    textAlign: 'center',
    marginTop: 8,
    fontSize: 15,
  },
  welcomeCard: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 12,
    marginBottom: 25,
  },
  welcomeTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#153B75',
  },
  welcomeText: {
    marginTop: 10,
    fontSize: 15,
    lineHeight: 23,
    color: '#444444',
  },
  sectionTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#202020',
  },
  eventCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E1E5EB',
  },
  eventTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#153B75',
    marginBottom: 9,
  },
  eventInfo: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 6,
  },
  button: {
    backgroundColor: '#174B91',
    padding: 13,
    borderRadius: 8,
    marginTop: 13,
    alignItems: 'center',
  },
  reminderButton: {
    backgroundColor: '#64748B',
    padding: 13,
    borderRadius: 8,
    marginTop: 9,
    alignItems: 'center',
  },
  reminderActive: {
    backgroundColor: '#18734B',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  details: {
    backgroundColor: '#EDF3FB',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  detailText: {
    color: '#333333',
    fontSize: 14,
    lineHeight: 21,
  },
  footer: {
    paddingTop: 22,
    alignItems: 'center',
    gap: 5,
  },
  footerText: {
    fontSize: 12,
    color: '#777777',
    textAlign: 'center',
  },
});
