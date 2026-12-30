# AquaFlow 💧

> **Research prototype — not production ready.** Synthetic leak sensor telemetry and alerts; no connected IoT sensors, leak localization validation or real alert delivery. Demonstration only; not a production service. Original feature descriptions below are aspirations rather than verified capabilities. See [audit notes](docs/AUDIT-2026-12-30.md).


![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=flat-square&logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-009688?style=flat-square&logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=flat-square&logo=python)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

> Smart Water Leakage Detection & Management System

AquaFlow uses IoT sensors and AI to detect leaks, monitor water distribution, and optimize resource usage.

## ✨ Features

- 💧 **Real-time Leak Detection** - AI-powered analysis of flow and pressure
- 📡 **IoT Sensor Network** - Continuous infrastructure monitoring
- 📍 **Precise Leak Location** - Triangulation for accurate identification
- 🔧 **Predictive Maintenance** - Identify failures before they occur
- 📊 **Water Usage Analytics** - Track consumption patterns
- 🚨 **Automated Alerting** - Instant notifications for issues
- ⚡ **Pressure Optimization** - AI recommendations to reduce risk
- 🎨 **Glassmorphism UI** - Modern dashboard with visualizations

## 🚀 Tech Stack

### Frontend
- **React 18.2.0** - UI Framework
- **Vite 5.0.8** - Build tool
- **Framer Motion 10.16.4** - Animation library
- **Lucide React** - Icon library

### Backend
- **FastAPI 0.104.1** - Python web framework
- **Uvicorn 0.24.0** - ASGI server
- **Pydantic 2.5.0** - Data validation

## 📦 Installation

### Frontend
```bash
cd code/frontend
npm install
npm run dev
```

### Backend
```bash
cd code/backend
pip install -r requirements.txt
python main.py
```

## 🎯 Usage

1. Monitor real-time sensor data
2. View leak risk assessments
3. Receive automated alerts
4. Analyze water usage patterns

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ by Vitarn-HQ
