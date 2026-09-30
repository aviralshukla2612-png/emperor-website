import IndustryPageContent from '../../../components/services/IndustryPageContent';

export const metadata = {
  title: 'Supply Chain & Logistics Software Solutions | Emperor Smart Solutions',
  description: 'Enterprise logistics management software, TMS route optimization, warehouse WMS systems, and freight dispatch platforms.',
};

const LOGISTICS_SERVICES = [
  {
    icon: 'Truck',
    title: 'Transportation Management Systems (TMS)',
    subtitle: 'Automated Dispatch & Routing',
    description: 'Build enterprise TMS solutions with dynamic driver dispatching, fuel cost optimization, and real-time shipment visibility.'
  },
  {
    icon: 'Server',
    title: 'Warehouse Management Software (WMS)',
    subtitle: 'Stock Control & RFID Tracking',
    description: 'Streamline order picking workflows, pallet placement, barcode/RFID scanning, and cross-docking operations.'
  },
  {
    icon: 'Zap',
    title: 'Last-Mile Delivery Mobile Apps',
    subtitle: 'Driver App & Proof of Delivery',
    description: 'Equip courier drivers with iOS/Android apps for turn-by-turn navigation, digital signature capture, and photo proof-of-delivery.'
  },
  {
    icon: 'Database',
    title: 'Supply Chain Visibility Dashboards',
    subtitle: 'End-to-End Shipment Control',
    description: 'Centralize freight metrics, ETA calculations, carrier performance scorecards, and customs clearance telemetry.'
  },
  {
    icon: 'ShieldCheck',
    title: 'IoT Cold-Chain Sensor Telemetry',
    subtitle: 'Temperature & Humidity Monitoring',
    description: 'Integrate IoT temperature and humidity sensors for pharmaceutical and perishable food cold-chain compliance.'
  },
  {
    icon: 'RefreshCw',
    title: 'EDI & Freight Broker API Gateways',
    subtitle: 'Automated Carrier EDI X12/EDIFACT',
    description: 'Automate EDI 204, 210, 214 freight status messages with ocean, rail, air, and trucking logistics networks.'
  }
];

const LOGISTICS_FAQS = [
  {
    question: 'How does custom TMS software optimize fleet fuel and route planning?',
    answer: 'Our TMS algorithms calculate multi-stop route sequences based on live traffic data, vehicle weight restrictions, driver HOS limits, and fuel efficiency metrics.'
  },
  {
    question: 'Can your logistics software integrate with EDI standard feeds?',
    answer: 'Yes, we support EDI ANSI X12 (204, 210, 214, 990) and EDIFACT standards, automating communications with shippers, carriers, and 3PL providers.'
  }
];

export default function LogisticsPage() {
  return (
    <IndustryPageContent 
      industryKey="logistics"
      industryTitle="Supply Chain & Logistics"
      eyebrowBadge="SUPPLY CHAIN & LOGISTICS SOLUTIONS"
      heroSpan1="End-to-End "
      heroSpan2="Supply Chain & Logistics Software"
      heroDescription="Architect enterprise TMS platforms, automated WMS warehouse solutions, last-mile delivery mobile apps, and real-time IoT cold-chain telemetry."
      services={LOGISTICS_SERVICES}
      faqs={LOGISTICS_FAQS}
    />
  );
}
