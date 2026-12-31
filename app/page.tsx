import DrugLicenceVerification from '@/components/DrugLicenceVerification';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Products } from '@/components/Products';
import { QRsection } from '@/components/QR';
import { WhatsAppButton } from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <Header />
      <main>
        <Hero />
        <DrugLicenceVerification
          licence20="UP32/20/2024/08941"
          licence21="UP32/21/2024/08942"
          issueDate="12 Jan 2024"
          validUpto="11 Jan 2029"
          gstin="09AABCA4521D1Z5"
          licenceHolder="Shri Shyam Medical Store (Prop. Anil Kumar Srivastava)"
          premises="Shop No. 14, Halwasiya Market, Hazratganj, Lucknow, UP – 226001"
          pharmacistName="Dr. Rajesh Kumar Verma (B.Pharm)"
          pharmacistQualification="B.Pharm"
          registrationNumber="UPPC-48291"
          pharmacistImage="/doctor.png"
          dutyTiming="8:00 AM – 10:00 PM"
          dutyDays="Mon–Sun"
        />
        {/* <About /> */}
        <Products />
        <QRsection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
