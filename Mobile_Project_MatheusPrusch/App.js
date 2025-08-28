import { useState, useRef } from 'react';
import { StyleSheet, View, Animated, ScrollView, TouchableOpacity, Dimensions, StatusBar } from 'react-native';
import { 
  Provider as PaperProvider, 
  Text, 
  TextInput, 
  Card, 
  Title, 
  Paragraph,
  Surface,
  useTheme,
  IconButton
} from 'react-native-paper';
import Header from './componentes/Header';

const { width, height } = Dimensions.get('window');

export default function App() {
  const [cep, setCep] = useState('');
  const [dadosCep, setDadosCep] = useState(null);
  const [loading, setLoading] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const theme = useTheme();

  // Função para buscar o CEP
  const buscaCep = async (value) => {
    if (!value || value.length !== 8) {
      return;
    }

    setLoading(true);
    let url = `https://viacep.com.br/ws/${value}/json/`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.erro) {
        setDadosCep(null);
        console.warn('CEP não encontrado');
      } else {
        setDadosCep(data);
        // Animação de entrada dos dados
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(slideAnim, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
          }),
        ]).start();
      }
    } catch (error) {
      console.error('Erro ao buscar CEP:', error);
      setDadosCep(null);
    } finally {
      setLoading(false);
    }
  };

  // Função para animação de clique
  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
      tension: 100,
      friction: 8,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 100,
      friction: 8,
    }).start();
  };

  const limparCEP = () => {
    setCep('');
    setDadosCep(null);
    // Reset animações
    fadeAnim.setValue(0);
    slideAnim.setValue(50);
  };

  return (
    <PaperProvider>
      <StatusBar barStyle="light-content" backgroundColor="#667eea" />
      <View style={styles.gradientBackground}>
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            <Header />
            
            {/* Card de Input */}
            <Card style={styles.inputCard} mode="elevated">
              <Card.Content>
                <TextInput
                  label="Digite o CEP"
                  placeholder="Ex: 12345678"
                  value={cep}
                  onChangeText={setCep}
                  keyboardType="numeric"
                  maxLength={8}
                  mode="outlined"
                  left={<TextInput.Icon icon="numeric" color="#667eea" />}
                  right={<TextInput.Icon icon="map-search" color="#667eea" />}
                  style={styles.input}
                  outlineColor="#e0e0e0"
                  activeOutlineColor="#667eea"
                />
              </Card.Content>
            </Card>

            {/* Botões */}
            <View style={styles.buttonContainer}>
              <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                <TouchableOpacity
                  onPress={() => buscaCep(cep)}
                  onPressIn={handlePressIn}
                  onPressOut={handlePressOut}
                  disabled={!cep || cep.length !== 8}
                  style={[styles.searchButton, (!cep || cep.length !== 8) && styles.buttonDisabled]}
                >
                  <View style={styles.searchButtonGradient}>
                    {loading ? (
                      <Text style={styles.searchButtonLabel}>Buscando...</Text>
                    ) : (
                      <Text style={styles.searchButtonLabel}>Buscar CEP</Text>
                    )}
                  </View>
                </TouchableOpacity>
              </Animated.View>
              
              <TouchableOpacity
                onPress={limparCEP}
                style={styles.clearButton}
              >
                <Text style={styles.clearButtonLabel}>Limpar</Text>
              </TouchableOpacity>
            </View>

            {/* Card do CEP digitado */}
            <Card style={styles.resultCard} mode="elevated">
              <Card.Content>
                <Title style={styles.resultTitle}>CEP Digitado</Title>
                <View style={styles.cepDisplay}>
                  <Text style={styles.resultText}>
                    {cep || 'Nenhum CEP digitado'}
                  </Text>
                </View>
              </Card.Content>
            </Card>

            {/* Resultado da busca */}
            {dadosCep ? (
              <Animated.View
                style={[
                  styles.animatedContainer,
                  {
                    opacity: fadeAnim,
                    transform: [{ translateY: slideAnim }],
                  },
                ]}
              >
                <Card style={styles.enderecoCard} mode="elevated">
                  <Card.Content>
                    <View style={styles.enderecoHeader}>
                      <IconButton icon="check-circle" size={24} iconColor="#4caf50" />
                      <Title style={styles.enderecoTitle}>Endereço Encontrado</Title>
                    </View>
                    
                    <View style={styles.enderecoGrid}>
                      <View style={styles.enderecoItem}>
                        <Text style={styles.enderecoLabel}>Logradouro:</Text>
                        <Text style={styles.enderecoValue}>{dadosCep.logradouro || 'Não informado'}</Text>
                      </View>
                      
                      <View style={styles.enderecoItem}>
                        <Text style={styles.enderecoLabel}>Bairro:</Text>
                        <Text style={styles.enderecoValue}>{dadosCep.bairro || 'Não informado'}</Text>
                      </View>
                      
                      <View style={styles.enderecoItem}>
                        <Text style={styles.enderecoLabel}>Cidade:</Text>
                        <Text style={styles.enderecoValue}>{dadosCep.localidade}</Text>
                      </View>
                      
                      <View style={styles.enderecoItem}>
                        <Text style={styles.enderecoLabel}>Estado:</Text>
                        <Text style={styles.enderecoValue}>{dadosCep.uf}</Text>
                      </View>
                    </View>
                  </Card.Content>
                </Card>
              </Animated.View>
            ) : (
              <Card style={styles.noDataCard} mode="elevated">
                <Card.Content style={styles.noDataContent}>
                  <IconButton icon="information" size={40} iconColor="#ff9800" />
                  <Paragraph style={styles.noDataText}>Nenhum dado encontrado</Paragraph>
                </Card.Content>
              </Card>
            )}

            {/* Card de informações */}
            <Card style={styles.infoCard} mode="elevated">
              <Card.Content>
                <Title style={styles.infoTitle}>Como usar:</Title>
                <View style={styles.infoList}>
                  <View style={styles.infoItem}>
                    <Text style={styles.infoBullet}>•</Text>
                    <Text style={styles.infoText}>Digite apenas números</Text>
                  </View>
                  <View style={styles.infoItem}>
                    <Text style={styles.infoBullet}>•</Text>
                    <Text style={styles.infoText}>O CEP deve ter 8 dígitos</Text>
                  </View>
                  <View style={styles.infoItem}>
                    <Text style={styles.infoBullet}>•</Text>
                    <Text style={styles.infoText}>Clique em "Buscar CEP" para consultar</Text>
                  </View>
                  <View style={styles.infoItem}>
                    <Text style={styles.infoBullet}>•</Text>
                    <Text style={styles.infoText}>Dados fornecidos pela API ViaCEP</Text>
                  </View>
                </View>
              </Card.Content>
            </Card>
          </View>
        </ScrollView>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  gradientBackground: {
    flex: 1,
    backgroundColor: '#667eea',
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 40,
  },
  inputCard: {
    marginBottom: 20,
    borderRadius: 16,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  input: {
    backgroundColor: 'transparent',
    fontSize: 18,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    gap: 16,
  },
  searchButton: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  searchButtonGradient: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#667eea',
  },
  clearButton: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderWidth: 2,
    borderColor: '#667eea',
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchButtonLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#fff',
    letterSpacing: 0.5,
  },
  clearButtonLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#667eea',
    letterSpacing: 0.5,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  resultCard: {
    marginBottom: 20,
    borderRadius: 16,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  resultTitle: {
    fontSize: 20,
    marginBottom: 12,
    color: '#2c3e50',
    fontWeight: 'bold',
  },
  cepDisplay: {
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  resultText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#667eea',
    letterSpacing: 2,
  },
  animatedContainer: {
    marginBottom: 20,
  },
  enderecoCard: {
    borderRadius: 16,
    elevation: 8,
    shadowColor: '#4caf50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    backgroundColor: 'rgba(76, 175, 80, 0.05)',
  },
  enderecoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  enderecoTitle: {
    fontSize: 22,
    color: '#2e7d32',
    fontWeight: 'bold',
    flex: 1,
  },
  enderecoGrid: {
    gap: 12,
  },
  enderecoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4caf50',
  },
  enderecoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
    flex: 1,
  },
  enderecoValue: {
    fontSize: 16,
    color: '#2e7d32',
    fontWeight: '500',
    flex: 2,
    textAlign: 'right',
  },
  noDataCard: {
    marginBottom: 20,
    borderRadius: 16,
    elevation: 6,
    shadowColor: '#ff9800',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    backgroundColor: 'rgba(255, 152, 0, 0.05)',
  },
  noDataContent: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  noDataText: {
    fontSize: 18,
    color: '#f57c00',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 8,
  },
  infoCard: {
    borderRadius: 16,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    backgroundColor: 'rgba(25, 118, 210, 0.05)',
  },
  infoTitle: {
    fontSize: 20,
    marginBottom: 16,
    color: '#1976d2',
    fontWeight: 'bold',
  },
  infoList: {
    gap: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 8,
  },
  infoBullet: {
    fontSize: 18,
    color: '#1976d2',
    fontWeight: 'bold',
    marginRight: 12,
    marginTop: 2,
  },
  infoText: {
    fontSize: 16,
    color: '#1976d2',
    lineHeight: 24,
    flex: 1,
  },
});
