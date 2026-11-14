import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { videoStreamingConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'Video Streaming & OTT Platform Solutions | Emperor Smart Solutions',
  description: 'Ultra-low latency HLS/DASH video streaming engines, OTT applications, DRM content protection, and live transcoding.',
};

export default function VideoStreamingPage() {
  return <ServicePageTemplate config={videoStreamingConfig} />;
}
