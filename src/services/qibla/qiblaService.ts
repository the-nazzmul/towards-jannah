import { Magnetometer } from 'expo-sensors';
import { Coordinates, Qibla } from 'adhan';

const QIBLA_DEGREES = 0;

export type QiblaReading = {
  qiblaBearing: number;
  deviceHeading: number;
  relativeAngle: number;
  accuracy: 'low' | 'medium' | 'high';
};

export function calculateQiblaBearing(latitude: number, longitude: number): number {
  const coords = new Coordinates(latitude, longitude);
  return Qibla(coords);
}

function headingFromMagnetometer(x: number, y: number): number {
  let angle = (Math.atan2(y, x) * 180) / Math.PI;
  angle = angle >= 0 ? angle : angle + 360;
  return angle;
}

function normalizeAngle(angle: number): number {
  return ((angle % 360) + 360) % 360;
}

export function subscribeToCompass(
  onReading: (reading: QiblaReading) => void,
  latitude: number,
  longitude: number
): () => void {
  const qiblaBearing = calculateQiblaBearing(latitude, longitude);

  Magnetometer.setUpdateInterval(200);

  const subscription = Magnetometer.addListener((data) => {
    const deviceHeading = headingFromMagnetometer(data.x, data.y);
    const relativeAngle = normalizeAngle(qiblaBearing - deviceHeading);
    const magnitude = Math.sqrt(data.x ** 2 + data.y ** 2 + data.z ** 2);
    const accuracy =
      magnitude > 40 ? 'high' : magnitude > 20 ? 'medium' : 'low';

    onReading({
      qiblaBearing,
      deviceHeading,
      relativeAngle,
      accuracy,
    });
  });

  return () => subscription.remove();
}

export { QIBLA_DEGREES };
