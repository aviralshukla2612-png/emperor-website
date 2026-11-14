import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { iotConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'IoT App Development & Connected Devices | Emperor Smart Solutions',
  description: 'IoT mobile applications, real-time sensor MQTT streaming, edge device telemetry, and hardware dashboards.',
};

export default function IoTPage() {
  return <ServicePageTemplate config={iotConfig} />;
}
