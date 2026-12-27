"use client";

import * as React from "react";
import { Container } from "@/components/ui/Container";
import { shopData, buildWhatsAppUrl } from "@/lib/shopData";
import {
  Wrench,
  Cpu,
  Laptop,
  Camera,
  HardDrive,
  Headphones,
  CheckCircle2,
  Clock,
  ShieldCheck,
  MessageCircle,
  ArrowRight,
  Sparkles,
  Printer,
  Video,
  Fingerprint,
  Shield,
} from "lucide-react";
import { motion } from "framer-motion";

interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  turnaround: string;
  warranty: string;
  image?: string;
  icon: React.ReactNode;
  highlights: string[];
  startingPrice: string;
  whatsappMessage: string;
}

const verifiedServices: ServiceItem[] = [
  {
    id: "repair",
    title: "Computer & Laptop Repair",
    category: "Chip-Level Diagnostics",
    image: "/assets/real/zebronics-motherboards.jpg",
    description:
      "Advanced motherboard micro-soldering, liquid spillage corrosion removal, power IC repairs, DC jack replacement, and display line fixes without expensive motherboard replacement.",
    turnaround: "24 – 48 Hours",
    warranty: "90-Day Shop Warranty",
    icon: <Wrench className="h-6 w-6 text-primary" />,
    startingPrice: "Starting ₹1,200",
    highlights: [
      "No-Fix, No-Fee upfront policy",
      "Infrared BGA rework & thermal imaging",
      "Liquid & water spillage recovery",
      "Corrupted BIOS chip flashing",
    ],
    whatsappMessage:
      "Hello GS IT Solutions, I need chip-level computer/laptop repair service. Please advise diagnostic process.",
  },
  {
    id: "upgrades",
    title: "Hardware Upgrades & Replacements",
    category: "Screen, SSD & RAM",
    image: "/assets/real/ssd-nvme.jpg",
    description:
      "Transform slow PCs into high-speed machines. Genuine NVMe SSD installation, RAM expansion, same-day OEM laptop screen fitting in 30-60 minutes, and original certified batteries.",
    turnaround: "Same-Day (30–90 Mins)",
    warranty: "6 Months to 3 Years Warranty",
    icon: <Cpu className="h-6 w-6 text-primary" />,
    startingPrice: "Starting ₹1,499",
    highlights: [
      "Free 100% data & Windows cloning",
      "Original Dell, HP, Lenovo & MacBook screens",
      "Complimentary heatsink thermal paste cleaning",
      "Grade-A OEM surge-protected batteries",
    ],
    whatsappMessage:
      "Hello GS IT Solutions, I want to upgrade my laptop's SSD/RAM/Screen. Please share pricing and time required.",
  },
  {
    id: "cctv",
    title: "CCTV Installation & Surveillance",
    category: "Security Systems",
    image: "/assets/real/cpplus-cctv.jpg",
    description:
      "End-to-end security surveillance for homes, retail stores, clinics, and offices. 2MP/4MP Full HD Prama & CP Plus packages with mobile app remote live streaming and night vision.",
    turnaround: "Installation within 24 Hours",
    warranty: "2 Years Brand Warranty",
    icon: <Camera className="h-6 w-6 text-primary" />,
    startingPrice: "Complete 4-Cam Kit ₹12,999",
    highlights: [
      "ColorVu & Infrared 30-meter night vision",
      "Android & iPhone remote live view & playback",
      "Weatherproof IP66 outdoor bullet cameras",
      "Professional concealed cabling & router setup",
    ],
    whatsappMessage:
      "Hello GS IT Solutions, I am interested in CCTV installation for my home/shop in Ahmedabad. Please arrange a quotation.",
  },
  {
    id: "pc-build",
    title: "Custom PC & Gaming Rig Assembly",
    category: "Desktop Workstations",
    image: "/assets/real/custom-pc-parts.jpg",
    description:
      "Bespoke desktop computer builds engineered for high-FPS gaming, 4K Premiere/DaVinci video rendering, 3D architectural CAD, and corporate accounting workstations.",
    turnaround: "Assembled & Tested in 24–48 Hrs",
    warranty: "3 Years Brand Component Warranty",
    icon: <Laptop className="h-6 w-6 text-primary" />,
    startingPrice: "Custom Builds from ₹42,000",
    highlights: [
      "Intel 14th Gen / AMD Ryzen 7000/9000",
      "NVIDIA RTX 4060 / 4070 graphic setups",
      "Stress-tested with 3DMark & Cinebench",
      "Clean cable management and optimal airflow",
    ],
    whatsappMessage:
      "Hello GS IT Solutions, I am planning a custom PC assembly with high-end components. Please share quotation.",
  },
  {
    id: "data-recovery",
    title: "Professional Data Recovery",
    category: "Storage Restoration",
    image: "/assets/data-recovery-hdd.jpg",
    description:
      "Safe retrieval of accounting tally data, business GST records, family photos, and documents from formatted, dropped, clicking, or water-damaged internal & external drives.",
    turnaround: "24 – 72 Hours",
    warranty: "100% Confidentiality Policy",
    icon: <HardDrive className="h-6 w-6 text-primary" />,
    startingPrice: "Starting ₹1,800",
    highlights: [
      "Non-destructive sector-by-sector cloning",
      "Supports HDD, NVMe/SATA SSD, USB & SD cards",
      "Strict data confidentiality guarantee",
      "Free initial sector inspection",
    ],
    whatsappMessage:
      "Hello GS IT Solutions, I have a disk with corrupted or lost data and need professional recovery.",
  },
  {
    id: "amc",
    title: "Corporate IT Support & AMC",
    category: "Annual Maintenance Contracts",
    image: "/assets/real/tplink-networking.jpg",
    description:
      "Comprehensive annual maintenance for Ahmedabad clinics, schools, CA offices, and commercial enterprises. Regular preventive tuning, antivirus monitoring, and rapid on-site emergency support.",
    turnaround: "2-Hour Priority On-Site Visit",
    warranty: "Year-Round Technical Support",
    icon: <Headphones className="h-6 w-6 text-primary" />,
    startingPrice: "From ₹3,999 / workstation / yr",
    highlights: [
      "Priority 2-hour breakdown assistance",
      "Quarterly physical servicing & thermal tune-up",
      "LAN, Wi-Fi router & printer sharing setup",
      "Automated local data backup solutions",
    ],
    whatsappMessage:
      "Hello GS IT Solutions, our office is looking for an IT AMC contract for our systems in Ahmedabad.",
  },
  {
    id: "printer-solutions",
    title: "Printer Sales, Setup & Repair",
    category: "Office & Home Printing",
    image: "/assets/real/hp-printer.jpg",
    description:
      "Complete sales, installation, and servicing for HP Smart Tank, Canon, Epson, and LaserJet printers. Includes Wi-Fi network sharing, printhead cleaning, roller replacement, and genuine ink/toner supply.",
    turnaround: "Same-Day Servicing",
    warranty: "Brand & Service Warranty",
    icon: <Printer className="h-6 w-6 text-primary" />,
    startingPrice: "",
    highlights: [
      "HP Smart Tank, InkTank & LaserJet models",
      "Wireless & multi-PC office printer sharing",
      "Printhead cleaning, paper jam & fuser repair",
      "Genuine ink bottles & toner cartridges",
    ],
    whatsappMessage:
      "Hello GS IT Solutions, I want details for Printer sales/repair service.",
  },
  {
    id: "vdp-systems",
    title: "Video Door Phone (VDP) Systems",
    category: "Smart Entry & Intercom",
    image: "/assets/real/vdp-system.jpg",
    description:
      "HD touchscreen indoor monitors with weatherproof night-vision outdoor camera doorbells and RFID unlock support. Ideal for bungalows, apartments, clinics, and secure office entrances.",
    turnaround: "Same-Day Installation",
    warranty: "1–2 Year Product Warranty",
    icon: <Video className="h-6 w-6 text-primary" />,
    startingPrice: "",
    highlights: [
      "7-inch HD touchscreen indoor monitor",
      "Two-way audio & clear night-vision camera",
      "Electric door lock & RFID keycard integration",
      "Multi-apartment & villa intercom wiring",
    ],
    whatsappMessage:
      "Hello GS IT Solutions, I am interested in Video Door Phone (VDP) installation.",
  },
  {
    id: "attendance-machine",
    title: "Biometric Attendance Machines",
    category: "Access & Time Tracking",
    image: "/assets/real/attendance-machine.jpg",
    description:
      "Accurate fingerprint, RFID card, and face-recognition attendance terminals (ZKTeco, eSSL) with complete software installation, shift management, and Excel/payroll report export.",
    turnaround: "Same-Day Setup & Training",
    warranty: "1-Year Manufacturer Warranty",
    icon: <Fingerprint className="h-6 w-6 text-primary" />,
    startingPrice: "",
    highlights: [
      "High-speed optical fingerprint & RFID reader",
      "LAN, Wi-Fi & USB attendance log sync",
      "Automated shift, overtime & payroll reports",
      "Door access control lock integration",
    ],
    whatsappMessage:
      "Hello GS IT Solutions, I need a Biometric Attendance Machine for our office.",
  },
  {
    id: "boom-barrier",
    title: "Automated Boom Barrier Systems",
    category: "Perimeter Gate Automation",
    image: "/assets/real/boom-barrier.jpg",
    description:
      "Heavy-duty automatic vehicle boom barriers for residential societies, commercial complexes, factories, and parking lots—supporting remote control, RFID/FASTag readers, and loop safety sensors.",
    turnaround: "Site Survey & Installation",
    warranty: "On-Site Service & Warranty",
    icon: <Shield className="h-6 w-6 text-primary" />,
    startingPrice: "",
    highlights: [
      "3m to 6m heavy-duty reflective boom arm",
      "Remote, push-button & RFID/FASTag access",
      "Anti-crush safety sensor & manual release",
      "Weatherproof motor for 24/7 continuous duty",
    ],
    whatsappMessage:
      "Hello GS IT Solutions, I want a quote for an Automated Boom Barrier installation.",
  },
];

export function ServicesSection() {
  const { shop } = shopData;

  return (
    <section id="services" className="py-20 lg:py-28 bg-surface border-b border-border/80">
      <Container>
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Specialized IT Solutions
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-ink">
            Expert <span className="text-primary">Technical Services</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted">
            From component-level micro soldering to high-performance gaming rigs and multi-camera CCTV installations — backed by certified engineers and honest quotes.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {verifiedServices.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.35 }}
              className="group flex flex-col justify-between rounded-3xl border border-border bg-paper p-6 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-lift"
            >
              <div>
                {service.image && (
                  <div className="mb-4 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-surface">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                {/* Card Header with Icon & Category */}
                <div className="flex items-start justify-between gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors">
                    {service.icon}
                  </div>
                  <div className="text-right">
                    <span className="text-[0.7rem] uppercase font-bold text-muted block">
                      {service.category}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 font-display text-xl font-extrabold text-ink group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                  {service.description}
                </p>

                {/* Highlights List */}
                <ul className="mt-4 space-y-2 pt-3 border-t border-border">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-ink font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer with Badges & CTA */}
              <div className="mt-6 pt-4 border-t border-border">
                <div className="flex items-center justify-between text-[0.72rem] text-muted mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3 text-primary" />
                    {service.turnaround}
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {service.warranty}
                  </span>
                </div>

                <a
                  href={buildWhatsAppUrl(shop.whatsappNumber, service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-surface border border-border px-4 py-2.5 text-xs font-bold text-ink transition hover:border-primary hover:text-primary hover:bg-primary/5 group/btn"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                  <span>Book Service / Inquire</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

