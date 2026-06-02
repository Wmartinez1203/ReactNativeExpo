import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';

export default function App() {
  // Estados para controlar los contadores de tareas
  const [tareasCompletadas, setTareasCompletadas] = useState(0);
  const [rachaDias, setRachaDias] = useState(1);

  // Funciones para los botones
  const incrementarTarea = () => setTareasCompletadas(tareasCompletadas + 1);
  const reiniciarProgreso = () => {
    setTareasCompletadas(0);
    setRachaDias(1);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1e1e24" />
      
      {/* Encabezado Académico */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>MiAppPerfecta v1.0</Text>
        <Text style={styles.headerSubtitle}>Materia: Dispositivos Móviles</Text>
      </View>

      {/* Tarjeta de Estadísticas principales */}
      <View style={styles.cardEstadisticas}>
        <Text style={styles.cardTitle}>Progreso de Hoy</Text>
        
        <View style={styles.metricasContainer}>
          <View style={styles.metricaBox}>
            <Text style={styles.metricaNumero}>{tareasCompletadas}</Text>
            <Text style={styles.metricaEtiqueta}>Tareas Hechas</Text>
          </View>
          
          <View style={styles.metricaBox}>
            <Text style={styles.metricaNumero}>{rachaDias}🔥</Text>
            <Text style={styles.metricaEtiqueta}>Días de Racha</Text>
          </View>
        </View>
      </View>

      {/* Sección de Controles / Botones */}
      <View style={styles.controlesContainer}>
        <TouchableOpacity style={styles.btnPrincipal} onPress={incrementarTarea}>
          <Text style={styles.btnTextoPrincipal}>＋ Completar Nueva Tarea</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.btnPrincipal, { backgroundColor: '#4a4e69', marginTop: 12 }]} 
          onPress={() => setRachaDias(rachaDias + 1)}
        >
          <Text style={styles.btnTextoPrincipal}>⭐ Incrementar Racha</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnSecundario} onPress={reiniciarProgreso}>
          <Text style={styles.btnTextoSecundario}>Reiniciar Contador</Text>
        </TouchableOpacity>
      </View>

      {/* Pie de página con tu nombre */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Desarrollado por: Nando Martínez</Text>
      </View>
    </SafeAreaView>
  );
}

// Estilos de la aplicación (CSS adaptado a Mobile)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121214', // Fondo oscuro elegante moderno
    paddingHorizontal: 20,
  },
  header: {
    marginTop: 40,
    marginBottom: 24,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#a0a0a5',
    marginTop: 4,
  },
  cardEstadisticas: {
    backgroundColor: '#1e1e24',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5, // Sombra para Android
    marginBottom: 30,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 16,
  },
  metricasContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  metricaBox: {
    alignItems: 'center',
  },
  metricaNumero: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#6366f1', // Color morado/azul tecnológico
  },
  metricaEtiqueta: {
    fontSize: 12,
    color: '#a0a0a5',
    marginTop: 4,
  },
  controlesContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  btnPrincipal: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  btnTextoPrincipal: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  btnSecundario: {
    borderWidth: 1,
    borderColor: '#ef4444',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 40,
  },
  btnTextoSecundario: {
    color: '#ef4444',
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerText: {
    color: '#6b7280',
    fontSize: 12,
  },
});
