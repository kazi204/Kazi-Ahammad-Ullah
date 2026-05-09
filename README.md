# BreathLink — AI Breath Biometric Authentication System

![BreathLink Banner](https://img.shields.io/badge/BreathLink-AI%20Biometric%20IoT%20Platform-00f5ff?style=for-the-badge)

## 🌐 Live Demo

🔗 **Live Website:** [https://kazi-ahammad-ullah.vercel.app/](https://kazi-ahammad-ullah.vercel.app/)

---

# 🚀 Project Overview

**BreathLink** is a futuristic AI-powered biometric IoT authentication platform built using ESP32, Firebase, and a real-time web dashboard.

The system uses human breath biometrics as an authentication factor by analyzing:

* Breath pressure
* Airflow duration
* Waveform patterns
* Breath stability
* Rise/decay speed
* Adaptive biometric thresholds

The platform combines:

* IoT hardware
* Real-time cloud synchronization
* AI-style biometric analysis
* Secure authentication
* Multi-user architecture
* Advanced waveform visualization
* Real-time analytics

BreathLink transforms a traditional ESP32 + Firebase project into a production-ready biometric SaaS-style cybersecurity platform.

---

# ✨ Key Features

## 🔐 Authentication System

* Firebase Email/Password Authentication
* Secure Login & Signup
* Forgot Password Recovery
* Session Persistence
* Route Protection
* Auto Redirect System
* Auth State Monitoring
* Role-Based Access Control

### User Roles

#### 👑 Admin

Admins can:

* Manage all users
* Monitor all devices
* View global analytics
* Control enrollment remotely
* Access security alerts
* View all authentication logs
* Monitor real-time device activity
* Manage relay/device states
* Assign devices to users

#### 👤 Normal User

Users can:

* View personal dashboard
* Access own waveform data
* View authentication history
* Monitor assigned device
* Access personal analytics
* Receive security alerts

Users cannot:

* Access other users' data
* Modify unauthorized database nodes
* Open admin routes

---

# 🧠 AI Breath Matching Engine

BreathLink upgrades traditional breath authentication using:

* Weighted biometric scoring
* Waveform similarity analysis
* Adaptive thresholds
* Confidence percentage generation
* Rise & decay speed detection
* Stability analysis
* Turbulence monitoring
* Behavioral biometric learning

### Example Match Output

```txt
Match Confidence: 94%
Authentication Status: VERIFIED
```

---

# 🌊 Waveform Capture System

The ESP32 continuously captures airflow waveform samples.

### Captured Data

* Waveform arrays
* Peak airflow
* Breath duration
* Timestamp
* Confidence values
* Breath dynamics

### Real-Time Dashboard Visualization

* Live waveform graph
* Historical waveform comparison
* Matched waveform overlay
* Similarity percentage
* Animated cyber-style graphs
* Real-time updates

### Technologies Used

* Chart.js
* Firebase Realtime Database
* ESP32
* MPX5010DP Pressure Sensor

---

# 🛡️ Anti-Spoof Detection

BreathLink includes intelligent spoof protection against:

* Artificial airflow
* Fan-generated air
* Repeated identical patterns
* Unrealistically smooth signals

### Security Detection Methods

* Variance analysis
* Micro-fluctuation detection
* Randomness checks
* Behavioral anomaly analysis

### Security Actions

* Authentication rejection
* Security alert trigger
* Threat logging
* Admin notification

---

# 📊 Real-Time Analytics

BreathLink provides enterprise-grade analytics.

### Analytics Dashboard Includes

* Authentication attempts/day
* Success vs failure charts
* Device uptime monitoring
* User activity tracking
* Emergency alert frequency
* Waveform trend analysis
* Real-time monitoring statistics

---

# ⚡ Device Management System

### Features

* ESP32 pairing system
* Unique device IDs
* Online/offline monitoring
* Heartbeat tracking
* Relay state management
* Multi-device architecture
* Real-time device synchronization

---

# 🚨 Alert & Monitoring System

### Supported Alerts

* Emergency detection
* Spoof attack detection
* Device offline warning
* Repeated authentication failures

### Notification System

* Dashboard popups
* Toast notifications
* Browser notifications
* Firebase alert sync
* Optional Telegram/email integration

---

# 🎨 Modern Cyber UI/UX

The dashboard is designed with a futuristic enterprise-grade interface.

### Design System

* Dark mode UI
* Glassmorphism effects
* Neon glow animations
* Responsive layout
* Smooth transitions
* Animated cards
* Modern analytics widgets
* Cyber-style waveform graphs

---

# 🏗️ Tech Stack

## Frontend

* HTML5
* CSS3
* Vanilla JavaScript
* Chart.js
* ApexCharts

## Backend & Cloud

* Firebase Authentication
* Firebase Realtime Database
* Firebase Hosting

## Hardware

* ESP32
* MPX5010DP Pressure Sensor
* LM358
* OLED SSD1306
* Relay Module
* Buzzer

---

# 📂 Project Structure

```txt
/public
  /css
  /js
  /pages
  /components
  /assets

/firebase
  auth.js
  database.js
  security.rules

/esp32
  BreathLink.ino

/dashboard
  admin.js
  user.js
  charts.js
```

---

# 🗄️ Firebase Database Structure

```json
{
  "users": {
    "uid123": {
      "name": "Ahad",
      "email": "ahad@gmail.com",
      "role": "user",
      "profileImage": "",
      "peak": 820,
      "duration": 510,
      "createdAt": 1710000000,
      "deviceId": "device_01"
    }
  },

  "devices": {
    "device_01": {
      "ownerUid": "uid123",
      "relayState": true,
      "status": "online",
      "lastHeartbeat": 1710000000
    }
  },

  "logs": {
    "uid123": {
      "history": {
        "log001": {
          "action": "MATCHED",
          "peak": 810,
          "duration": 500,
          "confidence": 92,
          "timestamp": 1710000000
        }
      }
    }
  }
}
```

---

# 🔥 Existing Features Preserved

The upgraded platform preserves all existing BreathLink functionality.

### Existing Features That Remain Active

* Smart enrollment
* Breath biometric matching
* Multi-user support
* Emergency detection
* Relay control
* Firebase synchronization
* Real-time dashboard
* Live logs
* OLED UI
* Adaptive learning
* Heartbeat monitoring
* Smart threshold matching

---

# 🔐 Firebase Security Rules

### Security Features

* Authenticated access only
* User data isolation
* Admin-only management routes
* Ownership validation
* Secure write validation
* Role protection
* XSS prevention
* Secure environment variables

---

# 📱 Personalized Dashboards

## 👤 User Dashboard

* Personal waveform visualization
* Authentication history
* Device monitoring
* Security alerts
* Success rate tracking
* Personal analytics

## 👑 Admin Dashboard

* Global analytics
* Total users
* Device monitoring
* Enrollment control
* Live system activity
* Security monitoring
* Full database visibility

---

# 🔄 Real-Time Synchronization

BreathLink uses Firebase Realtime Database for:

* Live device communication
* Instant dashboard updates
* Real-time waveform streaming
* Authentication logs
* Alert synchronization
* Device heartbeat tracking

---

# 📡 ESP32 Firmware Features

### Firmware Upgrades

* Modular architecture
* Waveform capture system
* Retry logic
* Offline queue system
* Memory optimization
* Secure Firebase communication
* Real-time synchronization
* Confidence upload system

---

# 🧪 AI & Research-Level Features

### Advanced Biometric Analysis

* Breath waveform matching
* Behavioral biometric learning
* Adaptive threshold calibration
* Confidence scoring
* Anomaly detection
* Dynamic airflow analysis

---

# 📈 Future Scalability

The architecture is designed for scalability.

### Future Enhancements

* AI anomaly detection
* PWA support
* Mobile app integration
* Voice feedback system
* QR device pairing
* OTP authentication
* Cloud AI processing
* Multi-region infrastructure
* Edge AI optimization

---

# 🚀 Deployment Guide

## Frontend Deployment

Deploy frontend using:

* Vercel
* Firebase Hosting
* Netlify

## ESP32 Deployment

1. Configure WiFi credentials
2. Add Firebase credentials
3. Upload firmware using Arduino IDE
4. Connect sensors & peripherals
5. Start real-time synchronization

---

# ⚙️ Firebase Setup

## Step 1 — Create Firebase Project

* Open Firebase Console
* Create a new project
* Enable Realtime Database
* Enable Firebase Authentication

## Step 2 — Authentication Setup

Enable:

* Email/Password Authentication

## Step 3 — Database Rules

Add secure Firebase rules.

## Step 4 — Add Firebase SDK

Include Firebase configuration inside frontend scripts.

---

# 🧩 Frontend Architecture

### Frontend Features

* Modular JavaScript
* Async/Await architecture
* Reusable components
* Protected routes
* Skeleton loaders
* Local caching
* Secure logout
* Responsive design

---

# 🔐 Security Best Practices

### Implemented Security Measures

* Firebase security rules
* Input sanitization
* Protected admin routes
* Ownership validation
* Session persistence
* Environment variable usage
* Secure authentication flows
* Real-time monitoring

---

# 📸 Optional Advanced Features

* Profile image upload
* Downloadable logs
* PDF reports
* QR pairing system
* Dark/light theme switch
* Browser notifications
* Telegram integration
* Email alerts
* Geolocation support
* AI anomaly detection

---

# 📷 System Hardware

| Component    | Purpose                   |
| ------------ | ------------------------- |
| ESP32        | Main Controller           |
| MPX5010DP    | Breath Pressure Detection |
| LM358        | Signal Amplification      |
| OLED SSD1306 | Device Interface          |
| Relay Module | Device Control            |
| Buzzer       | Alerts & Feedback         |

---

# 🧠 Core Concept

BreathLink uses human breathing patterns as a biometric authentication factor.

The system analyzes:

* Air pressure
* Breath duration
* Waveform structure
* Breath consistency
* Dynamic airflow behavior

This creates a personalized biometric signature unique to each user.

---

# 📌 Production Goals

The final platform is designed to feel like:

* Enterprise biometric SaaS
* AI-powered IoT security platform
* Research-grade authentication system
* Futuristic smart-home security solution
* Startup-quality cybersecurity product

---

# 🤝 Contributing

Contributions are welcome.

You can contribute by:

* Improving waveform analysis
* Enhancing UI/UX
* Adding AI features
* Optimizing firmware
* Improving security architecture
* Expanding analytics capabilities

---

# 📄 License

This project is licensed for educational, research, and development purposes.

---

# 👨‍💻 Developer

### Kazi Ahammad Ullah

* Full Stack Developer
* IoT System Developer
* AI & Cybersecurity Enthusiast

🌐 Portfolio: [https://kazi-ahammad-ullah.vercel.app/](https://kazi-ahammad-ullah.vercel.app/)

---

# ⭐ Final Vision

BreathLink is more than an IoT project.

It is a next-generation biometric cybersecurity platform combining:

* Artificial Intelligence
* IoT Infrastructure
* Real-Time Cloud Computing
* Behavioral Biometrics
* Cybersecurity Engineering
* Enterprise Analytics

The goal is to build a futuristic authentication ecosystem powered entirely by human breath biometrics.
