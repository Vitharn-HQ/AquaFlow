import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Droplets, AlertTriangle, MapPin, Activity, TrendingDown, CheckCircle, Play, Pause, Waves } from 'lucide-react'

function App() {
  const [isMonitoring, setIsMonitoring] = useState(false)
  const [sensors, setSensors] = useState([
    { id: 1, location: 'Main Pipeline A', flowRate: 120, pressure: 45, status: 'normal', leakRisk: 5 },
    { id: 2, location: 'Residential Zone B', flowRate: 85, pressure: 38, status: 'normal', leakRisk: 12 },
    { id: 3, location: 'Industrial Sector C', flowRate: 200, pressure: 52, status: 'warning', leakRisk: 35 },
    { id: 4, location: 'Agricultural Area D', flowRate: 150, pressure: 41, status: 'normal', leakRisk: 8 },
  ])
  const [alerts, setAlerts] = useState([])

  useEffect(() => {
    let interval
    if (isMonitoring) {
      interval = setInterval(() => {
        setSensors(prev => prev.map(s => {
          const flowChange = (Math.random() - 0.5) * 10
          const pressureChange = (Math.random() - 0.5) * 3
          const newFlow = Math.max(0, s.flowRate + flowChange)
          const newPressure = Math.max(0, s.pressure + pressureChange)
          const leakRisk = Math.min(100, Math.max(0, s.leakRisk + (Math.random() - 0.5) * 5))
          
          let status = 'normal'
          if (leakRisk > 30) status = 'warning'
          if (leakRisk > 60) status = 'critical'
          
          if (status === 'critical' && s.status !== 'critical') {
            setAlerts(prev => [...prev.slice(-4), {
              id: Date.now(),
              location: s.location,
              type: 'Leak Detected',
              severity: 'high',
              time: new Date().toLocaleTimeString()
            }])
          }
          
          return { ...s, flowRate: newFlow, pressure: newPressure, leakRisk, status }
        }))
      }, 2000)
    }
    return () => clearInterval(interval)
  }, [isMonitoring])

  const getStatusColor = (status) => {
    switch(status) {
      case 'critical': return 'from-red-500 to-orange-500'
      case 'warning': return 'from-yellow-500 to-amber-500'
      default: return 'from-cyan-500 to-blue-500'
    }
  }

  const totalFlow = sensors.reduce((acc, s) => acc + s.flowRate, 0)
  const avgPressure = sensors.reduce((acc, s) => acc + s.pressure, 0) / sensors.length
  const criticalSensors = sensors.filter(s => s.status === 'critical').length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-cyan-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-teal-400 bg-clip-text text-transparent mb-4"
          >
            AquaFlow
          </motion.h1>
          <p className="text-gray-400 text-lg">Smart Water Leakage Detection & Management System</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-400" />
                System Overview
              </h2>
              
              <div className="space-y-4">
                <div className="p-4 bg-cyan-500/10 rounded-xl border border-cyan-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">Total Flow Rate</span>
                    <Waves className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div className="text-2xl font-bold text-cyan-400">{totalFlow.toFixed(0)} L/min</div>
                </div>

                <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">Avg Pressure</span>
                    <Droplets className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="text-2xl font-bold text-blue-400">{avgPressure.toFixed(1)} PSI</div>
                </div>

                <div className="p-4 bg-red-500/10 rounded-xl border border-red-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">Critical Alerts</span>
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                  </div>
                  <div className="text-2xl font-bold text-red-400">{criticalSensors}</div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                Recent Alerts
              </h2>
              
              <div className="space-y-2 max-h-48 overflow-y-auto">
                <AnimatePresence>
                  {alerts.length === 0 ? (
                    <div className="text-center text-gray-500 py-4">
                      <CheckCircle className="w-8 h-8 mx-auto mb-2 opacity-30" />
                      <p className="text-sm">No alerts</p>
                    </div>
                  ) : (
                    alerts.map((alert) => (
                      <motion.div
                        key={alert.id}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="p-3 bg-red-500/10 rounded-lg border border-red-500/20"
                      >
                        <div className="font-medium text-red-400">{alert.type}</div>
                        <div className="text-sm text-gray-400">{alert.location}</div>
                        <div className="text-xs text-gray-500">{alert.time}</div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsMonitoring(!isMonitoring)}
              className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                isMonitoring 
                  ? 'bg-red-500 hover:bg-red-600' 
                  : 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600'
              }`}
            >
              {isMonitoring ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              {isMonitoring ? 'Stop Monitoring' : 'Start Monitoring'}
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-cyan-400" />
                Sensor Network
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sensors.map((sensor) => (
                  <motion.div
                    key={sensor.id}
                    whileHover={{ scale: 1.02 }}
                    className={`p-4 rounded-xl border transition-all ${
                      sensor.status === 'critical' 
                        ? 'bg-red-500/10 border-red-500/30' 
                        : sensor.status === 'warning'
                        ? 'bg-yellow-500/10 border-yellow-500/30'
                        : 'bg-white/5 border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-cyan-400" />
                        <span className="font-medium">{sensor.location}</span>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getStatusColor(sensor.status)}`}>
                        {sensor.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Flow Rate</span>
                        <span className="text-cyan-400">{sensor.flowRate.toFixed(0)} L/min</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Pressure</span>
                        <span className="text-blue-400">{sensor.pressure.toFixed(1)} PSI</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Leak Risk</span>
                        <span className={sensor.leakRisk > 30 ? 'text-red-400' : 'text-green-400'}>
                          {sensor.leakRisk.toFixed(0)}%
                        </span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2 mt-2">
                        <motion.div
                          className={`h-2 rounded-full bg-gradient-to-r ${sensor.leakRisk > 30 ? 'from-red-500 to-orange-500' : 'from-green-500 to-cyan-500'}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${sensor.leakRisk}%` }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-cyan-400">{sensors.length}</div>
            <div className="text-gray-400 text-sm">Active Sensors</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-blue-400">{alerts.length}</div>
            <div className="text-gray-400 text-sm">Total Alerts</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-teal-400">{(totalFlow * 60 * 24 / 1000).toFixed(0)}</div>
            <div className="text-gray-400 text-sm">Daily Usage (kL)</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-green-400">AI</div>
            <div className="text-gray-400 text-sm">Smart Detection</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
