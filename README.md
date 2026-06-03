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