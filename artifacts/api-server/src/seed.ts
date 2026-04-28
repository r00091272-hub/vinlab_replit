import { db, categoriesTable, productsTable } from "@workspace/db";

async function main() {
  const existingCategories = await db.select().from(categoriesTable);
  if (existingCategories.length > 0) {
    console.log(
      `Seed skipped — ${existingCategories.length} categories already exist.`,
    );
    return;
  }

  console.log("Seeding categories...");
  const categories = await db
    .insert(categoriesTable)
    .values([
      {
        slug: "lab",
        name: "Laboratory Equipment",
        description:
          "Precision microscopes, centrifuges, balances, and analytical instruments for research and clinical labs.",
        icon: "FlaskConical",
      },
      {
        slug: "medical",
        name: "Medical & Nursing Training",
        description:
          "Anatomical models, simulation manikins, and training aids for medical and nursing institutions.",
        icon: "HeartPulse",
      },
      {
        slug: "maps",
        name: "Maps, Globes & GIS",
        description:
          "Educational charts, illuminated globes, wall maps, and geo-spatial solutions.",
        icon: "Globe",
      },
      {
        slug: "industrial",
        name: "Industrial Solutions",
        description:
          "Workshop and industrial training equipment for technical institutions.",
        icon: "Wrench",
      },
    ])
    .returning();

  const bySlug = Object.fromEntries(categories.map((c) => [c.slug, c.id]));

  console.log("Seeding products...");
  await db.insert(productsTable).values([
    {
      slug: "trinocular-research-microscope",
      name: "Trinocular Research Microscope",
      categoryId: bySlug.lab!,
      shortDescription:
        "Advanced trinocular optical microscope with infinity-corrected optics, ideal for clinical research.",
      description:
        "A professional-grade trinocular microscope engineered for research labs and pathology departments. Features infinity-corrected plan achromatic objectives, a Koehler illumination system, and a trinocular head ready for camera-based imaging workflows.",
      image: "product-microscope.png",
      tag: "Optics",
      price: "On request",
      sku: "VL-LAB-MIC-3001",
      features: [
        "Infinity-corrected plan achromatic objectives (4×, 10×, 40×, 100× oil)",
        "Koehler illumination with adjustable LED intensity",
        "Trinocular head with c-mount adapter",
        "Mechanical stage with coaxial coarse/fine focus",
      ],
      specifications: {
        Magnification: "40× – 1000×",
        "Light Source": "3W LED, adjustable",
        "Head Type": "Trinocular, 30° inclined",
        "Stage Size": "180 × 155 mm",
        Warranty: "2 years",
      },
      inStock: true,
      featured: true,
    },
    {
      slug: "high-speed-benchtop-centrifuge",
      name: "High-Speed Benchtop Centrifuge",
      categoryId: bySlug.lab!,
      shortDescription:
        "Compact high-speed centrifuge with brushless motor for routine sample preparation.",
      description:
        "A reliable benchtop centrifuge designed for clinical and biochemistry workflows. Brushless motor, soft-touch programming, and an integrated lid lock deliver dependable, low-vibration performance for routine sample prep.",
      image: "product-centrifuge.png",
      tag: "Sample Prep",
      price: "On request",
      sku: "VL-LAB-CEN-2150",
      features: [
        "Maximum speed 15,000 RPM",
        "Brushless, maintenance-free motor",
        "30 user-programmable run profiles",
        "Automatic rotor recognition and imbalance detection",
      ],
      specifications: {
        "Max Speed": "15,000 RPM",
        "Max RCF": "21,000 × g",
        Capacity: "12 × 1.5 / 2.0 mL",
        Timer: "10 sec – 99 min",
      },
      inStock: true,
      featured: true,
    },
    {
      slug: "precision-analytical-balance",
      name: "Precision Analytical Balance",
      categoryId: bySlug.lab!,
      shortDescription:
        "0.1 mg readability analytical balance with internal calibration.",
      description:
        "Designed for the most demanding gravimetric workflows, this analytical balance offers 0.1 mg readability, fully automatic internal calibration, and a draft shield for stable, repeatable measurements.",
      image: "product-balance.png",
      tag: "Measurement",
      price: "On request",
      sku: "VL-LAB-BAL-0220",
      features: [
        "0.1 mg readability",
        "Fully automatic internal calibration",
        "Backlit graphical display",
        "RS-232 / USB output for LIMS integration",
      ],
      specifications: {
        Capacity: "220 g",
        Readability: "0.1 mg",
        "Pan Size": "Ø 90 mm",
        Calibration: "Internal motorized",
      },
      inStock: true,
      featured: true,
    },
    {
      slug: "full-body-articulated-skeleton",
      name: "Full-Body Articulated Skeleton",
      categoryId: bySlug.medical!,
      shortDescription:
        "Life-size articulated human skeleton on a five-roller stand, anatomically accurate.",
      description:
        "A premium teaching skeleton cast from a real specimen and fully articulated. Movable arms, legs, and jaw, removable skull cap, and detailed labelling on key bones make this the centrepiece of any anatomy lab.",
      image: "product-skeleton.png",
      tag: "Anatomy",
      price: "On request",
      sku: "VL-MED-SKL-1700",
      features: [
        "Cast from a natural specimen",
        "Fully articulated arms, legs, and jaw",
        "Removable 3-part skull",
        "Five-roller stand with brake",
      ],
      specifications: {
        Height: "170 cm",
        Weight: "9 kg",
        Material: "Unbreakable plastic",
        Includes: "Dust cover, manual",
      },
      inStock: true,
      featured: true,
    },
    {
      slug: "advanced-cpr-training-manikin",
      name: "Advanced CPR Training Manikin",
      categoryId: bySlug.medical!,
      shortDescription:
        "Adult CPR manikin with real-time feedback monitor for compressions and ventilations.",
      description:
        "A full-body adult manikin engineered for high-fidelity CPR training. Real-time digital feedback on compression depth, rate, recoil, and ventilation volume helps learners build muscle memory aligned with current resuscitation guidelines.",
      image: "product-cpr.png",
      tag: "Simulation",
      price: "On request",
      sku: "VL-MED-CPR-4200",
      features: [
        "Real-time compression depth, rate & recoil feedback",
        "Realistic chest rise on ventilation",
        "Carotid pulse simulation",
        "Replaceable airways for hygiene",
      ],
      specifications: {
        Type: "Adult full-body",
        Feedback: "LCD monitor with PC sync",
        Power: "Rechargeable Li-ion, USB-C",
        Includes: "Carry case, 10 airways",
      },
      inStock: true,
      featured: true,
    },
    {
      slug: "detailed-anatomical-heart-model",
      name: "Detailed Anatomical Heart Model",
      categoryId: bySlug.medical!,
      shortDescription:
        "2× life-size 4-part heart model showing chambers, valves, and major vessels.",
      description:
        "A 2× life-size, 4-part dissectible heart model that opens to reveal all four chambers, valves, and the conduction system. Ideal for cardiology rotations and patient education.",
      image: "product-heart.png",
      tag: "Cardiology",
      price: "On request",
      sku: "VL-MED-HRT-0820",
      features: [
        "4-part dissectible model",
        "Visible conduction system",
        "Mounted on removable base",
        "Detailed anatomy guide included",
      ],
      specifications: {
        Scale: "2× life-size",
        Parts: "4 dissectible",
        Material: "PVC, hand-painted",
        Dimensions: "23 × 14 × 14 cm",
      },
      inStock: true,
      featured: true,
    },
    {
      slug: "illuminated-political-globe",
      name: "Illuminated Political Globe",
      categoryId: bySlug.maps!,
      shortDescription:
        "30 cm illuminated political globe with bright LED and silent rotation.",
      description:
        "A premium illuminated political globe featuring up-to-date national borders, capitals, and major cities. Switches between political and physical maps when illuminated.",
      image: "product-globe.png",
      tag: "Geography",
      price: "On request",
      sku: "VL-MAP-GLB-0300",
      features: [
        "Dual political / physical map (LED-activated)",
        "Smooth, silent metal meridian",
        "Energy-efficient LED",
        "Up-to-date cartography",
      ],
      specifications: {
        Diameter: "30 cm",
        Height: "42 cm",
        Power: "USB-C, 5V",
        Languages: "English",
      },
      inStock: true,
      featured: true,
    },
    {
      slug: "wall-sized-educational-world-map",
      name: "Wall-Sized Educational World Map",
      categoryId: bySlug.maps!,
      shortDescription:
        "Large laminated political world map for classrooms and lecture halls.",
      description:
        "A wall-sized, fully laminated political world map with up-to-date borders, capitals, time zones, and major topographical features. Ready for dry-erase annotations.",
      image: "product-map.png",
      tag: "Cartography",
      price: "On request",
      sku: "VL-MAP-WLD-1200",
      features: [
        "Heavy-duty UV-resistant lamination",
        "Dry-erase compatible surface",
        "Brass eyelets for hanging",
        "Latest political boundaries",
      ],
      specifications: {
        Size: "120 × 90 cm",
        Lamination: "UV resistant, both sides",
        Scale: "1 : 35,000,000",
        "Map Type": "Political",
      },
      inStock: true,
      featured: true,
    },
  ]);

  console.log("Seed complete.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .then(() => process.exit(0));
