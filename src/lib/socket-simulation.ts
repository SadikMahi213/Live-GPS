// ============================================
// Mock Socket.io Simulation
// ============================================

type EventHandler = (...args: any[]) => void;

class MockSocket {
  private listeners: Map<string, EventHandler[]> = new Map();
  private intervals: ReturnType<typeof setInterval>[] = [];
  private vehiclePositions: Map<
    string,
    { lat: number; lng: number; heading: number; speed: number }
  > = new Map();

  constructor() {
    // Initialize with some default vehicle positions
  }

  on(event: string, handler: EventHandler): void {
    const handlers = this.listeners.get(event) || [];
    handlers.push(handler);
    this.listeners.set(event, handlers);
  }

  off(event: string, handler: EventHandler): void {
    const handlers = this.listeners.get(event) || [];
    this.listeners.set(
      event,
      handlers.filter((h) => h !== handler)
    );
  }

  emit(event: string, ...args: any[]): void {
    const handlers = this.listeners.get(event) || [];
    handlers.forEach((handler) => handler(...args));
  }

  addVehicle(
    id: string,
    position: { lat: number; lng: number; heading: number; speed: number }
  ): void {
    this.vehiclePositions.set(id, position);
  }

  startPositionUpdates(): void {
    const interval = setInterval(() => {
      this.vehiclePositions.forEach((pos, id) => {
        // Simulate movement
        const speedFactor = pos.speed / 100;
        const latDelta =
          Math.cos((pos.heading * Math.PI) / 180) * speedFactor * 0.001;
        const lngDelta =
          Math.sin((pos.heading * Math.PI) / 180) * speedFactor * 0.001;
        const newLat = pos.lat + latDelta + (Math.random() - 0.5) * 0.0005;
        const newLng = pos.lng + lngDelta + (Math.random() - 0.5) * 0.0005;
        const newHeading =
          pos.heading + (Math.random() - 0.5) * 20;
        const newSpeed = Math.max(
          0,
          Math.min(80, pos.speed + (Math.random() - 0.5) * 10)
        );

        const newPos = {
          lat: newLat,
          lng: newLng,
          heading: newHeading,
          speed: newSpeed,
        };
        this.vehiclePositions.set(id, newPos);

        this.emit("vehicle:position_update", {
          vehicleId: id,
          position: { lat: newLat, lng: newLng },
          heading: newHeading,
          speed: newSpeed,
          timestamp: new Date().toISOString(),
        });
      });
    }, 3000);

    this.intervals.push(interval);
  }

  startTripSimulation(tripId: string, route: { lat: number; lng: number }[]): void {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex >= route.length - 1) {
        clearInterval(interval);
        this.emit("trip:completed", {
          tripId,
          timestamp: new Date().toISOString(),
        });
        return;
      }

      currentIndex++;
      const point = route[currentIndex];
      const progress = Math.round(
        (currentIndex / (route.length - 1)) * 100
      );

      this.emit("trip:progress", {
        tripId,
        position: point,
        progress,
        eta: Math.round((route.length - 1 - currentIndex) * 0.5),
        timestamp: new Date().toISOString(),
      });
    }, 2000);

    this.intervals.push(interval);
  }

  startDemoMode(): void {
    // Simulate the full user flow for presentation mode
    const steps = [
      { event: "demo:user_booking", delay: 0 },
      { event: "demo:partner_receives", delay: 2000 },
      { event: "demo:partner_accepts", delay: 4000 },
      { event: "demo:vehicle_moving", delay: 6000 },
      { event: "demo:eta_changing", delay: 10000 },
      { event: "demo:trip_completes", delay: 20000 },
      { event: "demo:payment_success", delay: 22000 },
      { event: "demo:admin_update", delay: 24000 },
    ];

    steps.forEach(({ event, delay }) => {
      setTimeout(() => {
        this.emit(event, { timestamp: new Date().toISOString() });
      }, delay);
    });
  }

  // Simulate system metrics updates
  startMetricsUpdates(): void {
    const interval = setInterval(() => {
      this.emit("metrics:update", {
        activeTrips: 40 + Math.round(Math.random() * 10),
        onlinePartners: 150 + Math.round(Math.random() * 20),
        waitingUsers: Math.round(Math.random() * 15),
        avgResponseTime: 2 + Math.random() * 2,
        cpuUsage: 30 + Math.random() * 20,
        memoryUsage: 55 + Math.random() * 15,
        timestamp: new Date().toISOString(),
      });
    }, 5000);

    this.intervals.push(interval);
  }

  destroy(): void {
    this.intervals.forEach(clearInterval);
    this.intervals = [];
    this.listeners.clear();
    this.vehiclePositions.clear();
  }
}

// Singleton instance
let socketInstance: MockSocket | null = null;

export function getMockSocket(): MockSocket {
  if (!socketInstance) {
    socketInstance = new MockSocket();

    // Initialize with some vehicle positions
    socketInstance.addVehicle("veh-001", {
      lat: 40.758,
      lng: -73.9855,
      heading: 45,
      speed: 0,
    });
    socketInstance.addVehicle("veh-002", {
      lat: 40.7484,
      lng: -73.9857,
      heading: 180,
      speed: 35,
    });
    socketInstance.addVehicle("veh-003", {
      lat: 40.73,
      lng: -73.995,
      heading: 270,
      speed: 28,
    });
    socketInstance.addVehicle("veh-004", {
      lat: 40.75,
      lng: -73.97,
      heading: 90,
      speed: 42,
    });
  }
  return socketInstance;
}

export function destroyMockSocket(): void {
  if (socketInstance) {
    socketInstance.destroy();
    socketInstance = null;
  }
}
