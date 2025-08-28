import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Title, Paragraph, IconButton } from 'react-native-paper';

const Header = () => {
  return (
    <View style={styles.headerCard}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <IconButton
            icon="map-marker"
            size={50}
            iconColor="#667eea"
            style={styles.headerIcon}
          />
        </View>
        <Title style={styles.title}>Consulta de CEP</Title>
        <Paragraph style={styles.subtitle}>ViaCEP - API Oficial dos Correios</Paragraph>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerCard: {
    borderRadius: 20,
    marginBottom: 24,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
  },
  header: {
    alignItems: 'center',
    padding: 24,
  },
  iconContainer: {
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
    borderRadius: 50,
    padding: 8,
    marginBottom: 16,
  },
  headerIcon: {
    margin: 0,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#2c3e50',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    fontStyle: 'italic',
    opacity: 0.7,
    color: '#7f8c8d',
  },
});

export default Header;
