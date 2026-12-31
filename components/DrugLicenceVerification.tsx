import { Activity, Pill, Thermometer, Sparkles, Shield, PlusCircle } from 'lucide-react';

interface DrugLicenceVerificationProps {
  licence20: string;
  licence21: string;
  issueDate: string;
  validUpto: string;
  gstin: string;
  licenceHolder: string;
  premises: string;
  pharmacistName: string;
  pharmacistQualification: string;
  registrationNumber: string;
  pharmacistImage: string;
  dutyTiming: string;
  dutyDays: string;
}

const medicineCategories = [
  {
    title: 'Fever & Pain',
    description: 'Paracetamol, Ibuprofen',
    icon: Thermometer,
  },
  {
    title: 'Antibiotics',
    description: 'Prescription medicines',
    icon: Pill,
  },
  {
    title: 'Diabetes & BP',
    description: 'Chronic care',
    icon: Activity,
  },
  {
    title: 'Allergy & Cold',
    description: 'Antihistamines',
    icon: Sparkles,
  },
  {
    title: 'Gastro & Acidity',
    description: 'PPIs, antacids',
    icon: Shield,
  },
  {
    title: 'Vitamins & Calcium',
    description: 'Supplements',
    icon: PlusCircle,
  },
];

export default function DrugLicenceVerification({
  licence20,
  licence21,
  issueDate,
  validUpto,
  gstin,
  licenceHolder,
  premises,
  pharmacistName,
  pharmacistQualification,
  registrationNumber,
  pharmacistImage,
  dutyTiming,
  dutyDays,
}: DrugLicenceVerificationProps) {
  const licenceDetails = [
    {
      label: 'Retail Drug Licence · Form 20',
      value: licence20,
      note: 'Allopathic drugs (other than Schedule C, C1, X)',
    },
    {
      label: 'Retail Drug Licence · Form 21',
      value: licence21,
      note: 'Schedule C & C1 drugs',
    },
    {
      label: 'Issue Date · Valid Upto',
      value: `${issueDate} → ${validUpto}`,
      note: 'Licensing Authority: As per issued licence',
    },
    {
      label: 'GSTIN',
      value: gstin,
      note: 'Registered business identification',
    },
  ];

  return (
    <section id="licence" className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-1 text-sm font-semibold text-teal-700">Mandatory Disclosure</p>

            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Drug Licence Verification
            </h2>

            <p className="text-sm text-slate-500">औषधि अनुज्ञप्ति विवरण</p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Licence Details
          </div>
        </div>

        {/* LICENCE DETAILS */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-1 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {licenceDetails.map(item => (
              <div key={item.label} className="min-w-0 p-5">
                <p className="mb-2 text-xs font-medium text-slate-500">{item.label}</p>

                <p className="break-words text-base font-bold text-slate-900">{item.value}</p>

                <p className="mt-2 text-[11px] leading-relaxed text-slate-400">{item.note}</p>
              </div>
            ))}
          </div>

          {/* LICENCE HOLDER */}
          <div
            id="about"
            className="flex flex-col gap-2 border-t border-slate-100 bg-slate-50/80 px-5 py-4 text-xs text-slate-600 lg:flex-row lg:items-center lg:gap-6"
          >
            <p>
              <strong className="text-slate-700">Licence holder:</strong> {licenceHolder}
            </p>

            <p>
              <strong className="text-slate-700">Licensed premises:</strong> {premises}
            </p>
          </div>
        </div>

        {/* PHARMACIST + MEDICINE CATEGORIES */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {/* PHARMACIST CARD */}
          <div className="h-full w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-6 sm:flex-row">
              {/* PHARMACIST IMAGE */}
              <div className="shrink-0 sm:w-36">
                <div className="mx-auto h-40 w-36 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm sm:mx-0">
                  <img
                    src={pharmacistImage}
                    alt={`Registered pharmacist ${pharmacistName}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              {/* PHARMACIST INFORMATION */}
              <div className="w-full">
                <p className="text-sm font-semibold text-teal-700">Registered Pharmacist on Duty</p>

                <h3 className="mt-1 text-xl font-bold leading-tight text-slate-900 sm:text-2xl">
                  {pharmacistName}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {pharmacistQualification} · Registered under the Pharmacy Act, 1948
                </p>

                {/* REGISTRATION DETAILS */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-teal-100 bg-teal-50/50 p-3">
                    <p className="text-[11px] text-slate-500">UP Pharmacy Council Reg. No.</p>

                    <p className="mt-1 text-sm font-bold text-teal-800">{registrationNumber}</p>
                  </div>

                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <p className="text-[11px] text-slate-500">Qualification</p>

                    <p className="mt-1 text-sm font-bold text-slate-800">
                      {pharmacistQualification}
                    </p>
                  </div>
                </div>

                {/* DUTY TIMINGS */}
                <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50 p-3">
                  <p className="text-[11px] text-slate-500">Duty Timings</p>

                  <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
                    <span className="h-2 w-2 rounded-full bg-teal-500" />

                    <strong className="text-slate-800">{dutyTiming}</strong>

                    <span className="text-slate-400">({dutyDays})</span>
                  </div>
                </div>

                {/* PRESCRIPTION DISCLOSURE */}
                <p className="mt-4 text-xs leading-6 text-slate-500">
                  Prescription medicines are dispensed only by the registered pharmacist against a
                  valid prescription from a registered medical practitioner.
                </p>
              </div>
            </div>
          </div>

          {/* MEDICINE CATEGORIES */}
          <div className="h-full w-full rounded-2xl bg-slate-900 p-5 shadow-lg sm:p-6">
            <p className="text-sm font-semibold text-teal-300">What we stock</p>

            <h3 className="text-xl font-extrabold text-white">Medicine Categories</h3>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {medicineCategories.map(category => {
                const Icon = category.icon;

                return (
                  <div
                    key={category.title}
                    className="rounded-xl border border-slate-700 bg-slate-800/80 p-3 transition-colors duration-200 hover:border-teal-500/50 hover:bg-slate-800"
                  >
                    <div className="bg-teal-500/15 mb-3 flex h-9 w-9 items-center justify-center rounded-lg text-teal-300">
                      <Icon size={19} strokeWidth={1.8} />
                    </div>

                    <h4 className="text-sm font-bold leading-tight text-white">{category.title}</h4>

                    <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                      {category.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
