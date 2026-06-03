```markdown
# 📱 Informe Técnico: Instalación y Configuración de React Native con Expo

**Materia:** Desarrollo de Aplicaciones para Dispositivos Móviles  
**Estudiante:** Nando Martínez  
**Fecha:** Junio 2026  

---

## 📝 Resumen del Proyecto
Este informe documenta de manera detallada el proceso paso a paso para la instalación, configuración y resolución de problemas del entorno de desarrollo de **React Native utilizando Expo (SDK 54)**. Adicionalmente, se incluye el desarrollo de una aplicación práctica interactiva ("Contador de Tareas y Hábitos Diarios") diseñada para demostrar el correcto funcionamiento del ecosistema móvil y la gestión de estados.

---

## 🛠️ Requisitos Previos Instalados
Antes de iniciar con el entorno de Expo, se verificó e instaló el entorno de ejecución de JavaScript en el sistema local mediante la terminal de Windows PowerShell, obteniendo las siguientes versiones:

* **Node.js:** `v25.8.0`
* **npm:** `11.11.0`

---

## 🚀 Guía de Instalación y Configuración Paso a Paso

### Paso 1: Creación del Proyecto Base
Se ejecutó el CLI oficial de Expo para generar la estructura inicial del proyecto. Para garantizar una compatibilidad del 100% con la versión global de *Expo Go* disponible en el dispositivo físico de pruebas (versión `54.0.8`), se especificó la descarga de la plantilla nativa del **SDK 54**:

```bash
npx create-expo-app@latest MiAppPerfecta --template blank@54

```

### Paso 2: Navegación al Directorio

Una vez descargada y extraída la plantilla con sus dependencias iniciales, se accedió al directorio raíz del proyecto mediante la consola:

```bash
cd MiAppPerfecta

```

### Paso 3: Inicialización del Servidor de Desarrollo (Metro Bundler)

Se levantó el empaquetador de JavaScript Metro ejecutando el script nativo de arranque:

```bash
npm start

```

*Nota técnica: El servidor compiló los archivos base y habilitó el servicio en el puerto `8081` de la IP local, generando un código QR dinámico en la consola para la sincronización inalámbrica.*

### Paso 4: Vinculación y Sincronización Móvil

1. Se abrió la aplicación **Expo Go** (Versión `54.0.8`) en el dispositivo físico Android.
2. Se aseguró que tanto la computadora de desarrollo como el teléfono móvil estuvieran conectados exactamente a la **misma red Wi-Fi**.
3. Se escaneó el código QR de la pantalla, lo que inició la descarga del paquete de código. El Metro Bundler compiló exitosamente **686 módulos de JavaScript** en un tiempo de respuesta de `7867ms`, mostrando la interfaz en el teléfono.

---

## 💻 Desarrollo de la Aplicación Práctica

Para demostrar la reactividad y arquitectura de componentes del entorno, se modificó el archivo principal `App.js` para construir un **Contador de Tareas y Hábitos**.

### Código Completo Implementado (`App.js`):

```javascript
import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';

export default function App() {
  // Estados para controlar los contadores de tareas de forma reactiva
  const [tareasCompletadas, setTareasCompletadas] = useState(0);
  const [rachaDias, setRachaDias] = useState(1);

  // Funciones controladoras de eventos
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

      {/* Pie de página */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Desarrollado por: Nando Martínez</Text>
      </View>
    </SafeAreaView>
  );
}

// Estilos de la aplicación basados en Flexbox
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121214',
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
    elevation: 5,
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
    color: '#6366f1',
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

```

---

## 📂 Arquitecture de Carpetas del Proyecto

A continuación se detalla la función analítica de los elementos clave que componen el entorno de trabajo generado en Visual Studio Code:

| Archivo / Carpeta | Tipo | Función Técnica |
| --- | --- | --- |
| `App.js` | Archivo | **Punto de entrada principal** de la aplicación. Contiene el árbol de componentes y la lógica de estado. |
| `package.json` | Archivo | Manifiesto del proyecto. Define los scripts de arranque (`npm start`) y las versiones de las dependencias globales. |
| `node_modules/` | Carpeta | Directorio local donde se almacenan físicamente las librerías secundarias y módulos de node. |
| `.expo/` | Carpeta | Almacena configuraciones e historiales del Metro Bundler para agilizar las conexiones remotas. |

---

## 📡 Control de Versiones de Respaldo (Git y GitHub)

Como buena práctica de ingeniería, se inicializó el control de versiones local y se vinculó con un repositorio seguro en la nube mediante la suite de comandos Git:

```bash
git init
git add .
git commit -m "Primer commit: App funcional para la materia"
git branch -M main
git remote add origin [https://github.com/Wmartinez1203/ReactNativeExpo.git](https://github.com/Wmartinez1203/ReactNativeExpo.git)
git push -u origin main

```

---

**Conclusión:** El entorno de desarrollo fue instalado de manera óptima. El uso de herramientas modernas como Expo agilizó el despliegue multiplataforma sin requerir emuladores pesados durante la fase de prototipado.

```

¡Con esto ya tienes toda la documentación lista! Solo cópiala, colócala en tu repositorio y tendrás tu entrega perfecta.

```