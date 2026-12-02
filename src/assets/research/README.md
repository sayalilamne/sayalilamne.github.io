# Research page images

Each frame on `/projects/research-leadership` fills from a file in this folder
named after its slot id (`.jpg`, `.jpeg`, `.png` or `.webp`). Add the file and
the frame updates; no code changes needed. Until then the frame stays an empty
neutral box. In `npm run dev`, empty frames show their slot id.

To change crop or fit, edit the matching `image` entry in
`src/data/research.ts` (`fit: 'contain' | 'cover'`, `focus: '50% 30%'`).

| Slot id | Used for | Fit |
| --- | --- | --- |
| `hero-conference` | Hero photo, presenting at a conference (4:5) | cover |
| `pub-v2b-ashrae-2026` | V2B Integration paper, first page | contain |
| `pub-dc-epef-nbi-2026` | DC-EPEF framework cover | contain |
| `pub-resilience-frameworks-ashrae-2026` | Emerging Resilience Frameworks paper | contain |
| `pub-load-management-aceee-2026` | Load-Management Controls paper | contain |
| `pub-decarbonization-nasem-2024` | National Academies report cover | contain |
| `res-zne-factsheets` | ZNE Factsheets | contain |
| `res-hpwh-awhi` | Heat Pump Water Heaters (AWHI) | contain |
| `res-managed-charging-fundamentals` | Fundamentals of Managed Charging | contain |
| `res-managed-charging-benefits` | Benefits of Managed Charging | contain |
| `res-ld-ev-charging` | Light-Duty EV Charging Infrastructure | contain |
| `res-mhd-ev-charging` | Medium- & Heavy-Duty EV Charging Infrastructure | contain |
| `res-evse-storage-pv-permitting` | EVSE, Storage & Solar PV Permitting Guidelines | contain |
| `res-nbi-electrification-training` | NBI High-Efficiency Electrification Training | contain |
| `conf-ashrae-summer-2026` | ASHRAE Summer Conference 2026 photo (4:5) | cover |
| `conf-becc-2025` | BECC Conference 2025 photo (4:5) | cover |
