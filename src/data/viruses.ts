import type { VirusDefinition } from '../types';

export const VIRUSES: Record<string, VirusDefinition> = {
  covid19: {
    id: 'covid19',
    name: 'COVID-19',
    scientificName: 'SARS-CoV-2',
    description: 'A respiratory coronavirus that primarily attacks the lungs and can cause severe pneumonia. It enters through ACE2 receptors in the respiratory tract.',
    color: 0xff6633,
    particleSize: 0.04,
    targetOrgans: ['lungs', 'heart'],
    symptoms: ['Fever', 'Dry cough', 'Shortness of breath', 'Fatigue', 'Loss of taste/smell', 'Chest pain'],
    stages: [
      {
        id: 'entry',
        name: 'Viral Entry',
        dayRange: [0, 2],
        description: 'The virus enters through the nose or mouth and binds to cells in the upper respiratory tract.',
        scientificDescription: 'SARS-CoV-2 spike protein binds ACE2 receptors on respiratory epithelial cells. The virus undergoes endocytosis and releases its RNA genome into the host cell cytoplasm.',
        organEffects: {
          lungs: { inflammation: 0.05, viralLoad: 0.1, damageLevel: 0, glowIntensity: 0.2, glowColor: 0xff8844 },
        },
      },
      {
        id: 'replication',
        name: 'Viral Replication',
        dayRange: [2, 5],
        description: 'The virus hijacks lung cells to make copies of itself, spreading deeper into the lungs.',
        scientificDescription: 'Viral RNA replicase produces negative-sense RNA templates for genome replication. Structural proteins are synthesized in the ER and assembled in the ERGIC. Virions bud and infect neighboring cells.',
        organEffects: {
          lungs: { inflammation: 0.3, viralLoad: 0.6, damageLevel: 0.1, glowIntensity: 0.5, glowColor: 0xff6633 },
          heart: { inflammation: 0.05, viralLoad: 0.1, damageLevel: 0, glowIntensity: 0.15, glowColor: 0xff8844 },
        },
      },
      {
        id: 'immune_response',
        name: 'Immune Response',
        dayRange: [5, 8],
        description: 'The immune system fights back with inflammation. White blood cells flood the lungs, causing swelling and fluid buildup.',
        scientificDescription: 'Innate immune response triggers cytokine release (IL-6, TNF-α, IFN-γ). Neutrophils and macrophages infiltrate alveolar spaces. Adaptive immunity activates T-cells and B-cells. Risk of cytokine storm in severe cases.',
        organEffects: {
          lungs: { inflammation: 0.7, viralLoad: 0.8, damageLevel: 0.3, glowIntensity: 0.8, glowColor: 0xff4411 },
          heart: { inflammation: 0.3, viralLoad: 0.2, damageLevel: 0.1, glowIntensity: 0.4, glowColor: 0xff6633 },
        },
      },
      {
        id: 'symptom_onset',
        name: 'Peak Symptoms',
        dayRange: [8, 12],
        description: 'Symptoms are at their worst. Breathing becomes difficult as damaged lungs struggle to exchange oxygen. The heart works harder to compensate.',
        scientificDescription: 'Alveolar damage leads to diffuse alveolar damage (DAD) pattern. Type I pneumocyte necrosis, hyaline membrane formation. Potential progression to ARDS. Cardiac stress from hypoxemia and inflammatory mediators.',
        organEffects: {
          lungs: { inflammation: 0.9, viralLoad: 0.5, damageLevel: 0.6, glowIntensity: 1.0, glowColor: 0xff2200 },
          heart: { inflammation: 0.5, viralLoad: 0.15, damageLevel: 0.25, glowIntensity: 0.6, glowColor: 0xff4422 },
        },
      },
      {
        id: 'outcome',
        name: 'Recovery',
        dayRange: [12, 21],
        description: 'The immune system clears the virus. Inflammation gradually subsides. Lung tissue begins to heal, though some damage may persist.',
        scientificDescription: 'Viral clearance by neutralizing antibodies and cytotoxic T-cells. Resolution of inflammatory infiltrate. Fibroblast activation may lead to pulmonary fibrosis in severe cases. Antibody levels peak at 2-3 weeks.',
        organEffects: {
          lungs: { inflammation: 0.3, viralLoad: 0.05, damageLevel: 0.25, glowIntensity: 0.3, glowColor: 0x44aa88 },
          heart: { inflammation: 0.1, viralLoad: 0, damageLevel: 0.1, glowIntensity: 0.15, glowColor: 0x44aa88 },
        },
      },
    ],
  },

  influenza: {
    id: 'influenza',
    name: 'Influenza',
    scientificName: 'Influenza A/B virus',
    description: 'A common respiratory virus that infects the nose, throat, and lungs. Spreads easily through respiratory droplets.',
    color: 0x44bb66,
    particleSize: 0.035,
    targetOrgans: ['lungs', 'intestines'],
    symptoms: ['High fever', 'Body aches', 'Headache', 'Sore throat', 'Nasal congestion', 'Nausea'],
    stages: [
      {
        id: 'entry',
        name: 'Viral Entry',
        dayRange: [0, 1],
        description: 'Influenza enters through the respiratory tract and attaches to cells lining the airways.',
        scientificDescription: 'Hemagglutinin (HA) glycoprotein binds sialic acid residues on respiratory epithelial cells. The virus is internalized via receptor-mediated endocytosis. M2 ion channel acidifies the virion, releasing viral ribonucleoprotein complexes.',
        organEffects: {
          lungs: { inflammation: 0.05, viralLoad: 0.15, damageLevel: 0, glowIntensity: 0.2, glowColor: 0x66cc88 },
        },
      },
      {
        id: 'replication',
        name: 'Viral Replication',
        dayRange: [1, 3],
        description: 'The virus replicates rapidly in lung and airway cells. It can also affect the digestive system.',
        scientificDescription: 'Viral RNA-dependent RNA polymerase (RdRp) replicates genome segments in the nucleus. Progeny virions bud from the apical surface of epithelial cells. Neuraminidase cleaves sialic acid to release new virions.',
        organEffects: {
          lungs: { inflammation: 0.35, viralLoad: 0.7, damageLevel: 0.1, glowIntensity: 0.55, glowColor: 0x44bb66 },
          intestines: { inflammation: 0.15, viralLoad: 0.25, damageLevel: 0.05, glowIntensity: 0.2, glowColor: 0x66cc88 },
        },
      },
      {
        id: 'immune_response',
        name: 'Immune Response',
        dayRange: [3, 5],
        description: 'The body mounts a strong immune response with fever and inflammation to fight the infection.',
        scientificDescription: 'Pattern recognition receptors (RIG-I, TLR3/7) detect viral RNA, triggering type I/III interferon production. NK cells and cytotoxic T-lymphocytes target infected cells. Fever is induced by prostaglandin E2 in the hypothalamus.',
        organEffects: {
          lungs: { inflammation: 0.6, viralLoad: 0.5, damageLevel: 0.2, glowIntensity: 0.7, glowColor: 0x33aa55 },
          intestines: { inflammation: 0.3, viralLoad: 0.15, damageLevel: 0.1, glowIntensity: 0.35, glowColor: 0x44bb66 },
        },
      },
      {
        id: 'symptom_onset',
        name: 'Peak Symptoms',
        dayRange: [5, 7],
        description: 'Body aches, high fever, and respiratory symptoms are at their peak. The GI tract may also be affected.',
        scientificDescription: 'Widespread epithelial cell death in bronchi and bronchioles. Inflammatory exudate fills airways. Systemic cytokine release causes myalgia, fever, and malaise. GI symptoms from viral replication in intestinal epithelium.',
        organEffects: {
          lungs: { inflammation: 0.75, viralLoad: 0.3, damageLevel: 0.35, glowIntensity: 0.85, glowColor: 0x22aa44 },
          intestines: { inflammation: 0.4, viralLoad: 0.1, damageLevel: 0.15, glowIntensity: 0.45, glowColor: 0x33aa55 },
        },
      },
      {
        id: 'outcome',
        name: 'Recovery',
        dayRange: [7, 10],
        description: 'The virus is cleared and symptoms improve. Most people recover fully within 1-2 weeks.',
        scientificDescription: 'Neutralizing antibodies (anti-HA, anti-NA) clear remaining virions. Tissue repair begins with basal cell proliferation. Mucosal IgA provides short-term local immunity. Memory B and T cells established.',
        organEffects: {
          lungs: { inflammation: 0.15, viralLoad: 0.02, damageLevel: 0.1, glowIntensity: 0.2, glowColor: 0x44aa88 },
          intestines: { inflammation: 0.05, viralLoad: 0, damageLevel: 0.03, glowIntensity: 0.1, glowColor: 0x44aa88 },
        },
      },
    ],
  },

  hiv: {
    id: 'hiv',
    name: 'HIV',
    scientificName: 'Human Immunodeficiency Virus',
    description: 'A retrovirus that attacks the immune system by destroying CD4+ T-cells, progressively weakening the body\'s ability to fight infections.',
    color: 0xaa44ff,
    particleSize: 0.03,
    targetOrgans: ['kidneys', 'brain', 'liver'],
    symptoms: ['Fever', 'Swollen lymph nodes', 'Night sweats', 'Weight loss', 'Chronic fatigue', 'Opportunistic infections'],
    stages: [
      {
        id: 'entry',
        name: 'Viral Entry',
        dayRange: [0, 3],
        description: 'HIV enters the body and targets immune cells (CD4+ T-cells) in the blood and lymph nodes.',
        scientificDescription: 'HIV gp120 binds CD4 receptor, then co-receptor (CCR5 or CXCR4) on T-helper cells. gp41 mediates membrane fusion. Viral RNA and reverse transcriptase enter the cytoplasm.',
        organEffects: {
          kidneys: { inflammation: 0.02, viralLoad: 0.05, damageLevel: 0, glowIntensity: 0.1, glowColor: 0xbb66ff },
        },
      },
      {
        id: 'replication',
        name: 'Viral Replication',
        dayRange: [3, 14],
        description: 'The virus integrates into immune cell DNA and replicates, spreading through the bloodstream to organs throughout the body.',
        scientificDescription: 'Reverse transcriptase converts viral RNA to DNA. Integrase inserts proviral DNA into host genome. Viral proteins are produced and assembled. Budding virions infect new CD4+ cells. Viral set point established.',
        organEffects: {
          kidneys: { inflammation: 0.15, viralLoad: 0.35, damageLevel: 0.05, glowIntensity: 0.3, glowColor: 0xaa44ff },
          brain: { inflammation: 0.1, viralLoad: 0.2, damageLevel: 0.03, glowIntensity: 0.2, glowColor: 0xbb66ff },
          liver: { inflammation: 0.1, viralLoad: 0.25, damageLevel: 0.05, glowIntensity: 0.25, glowColor: 0xaa44ff },
        },
      },
      {
        id: 'immune_response',
        name: 'Immune Response',
        dayRange: [14, 28],
        description: 'The immune system attempts to control the virus but HIV directly attacks the immune cells fighting it, creating a losing battle.',
        scientificDescription: 'CTL (CD8+) response partially controls viremia. However, HIV mutates rapidly (antigenic variation) evading antibody neutralization. Ongoing CD4+ cell destruction exceeds thymic output. Chronic immune activation accelerates T-cell exhaustion.',
        organEffects: {
          kidneys: { inflammation: 0.3, viralLoad: 0.5, damageLevel: 0.15, glowIntensity: 0.5, glowColor: 0x9933ee },
          brain: { inflammation: 0.25, viralLoad: 0.35, damageLevel: 0.1, glowIntensity: 0.4, glowColor: 0xaa44ff },
          liver: { inflammation: 0.25, viralLoad: 0.4, damageLevel: 0.12, glowIntensity: 0.4, glowColor: 0x9933ee },
        },
      },
      {
        id: 'symptom_onset',
        name: 'Acute HIV Syndrome',
        dayRange: [28, 42],
        description: 'Flu-like symptoms appear as the virus damages the immune system. Organs throughout the body begin to show effects of immune compromise.',
        scientificDescription: 'Acute retroviral syndrome: high viremia (>10^6 copies/mL), rapid CD4+ decline. HIV-associated nephropathy (HIVAN) affects kidneys. Viral proteins cross blood-brain barrier causing neuroinflammation. Hepatic steatosis from metabolic disruption.',
        organEffects: {
          kidneys: { inflammation: 0.55, viralLoad: 0.65, damageLevel: 0.3, glowIntensity: 0.7, glowColor: 0x8822dd },
          brain: { inflammation: 0.45, viralLoad: 0.5, damageLevel: 0.25, glowIntensity: 0.6, glowColor: 0x9933ee },
          liver: { inflammation: 0.4, viralLoad: 0.5, damageLevel: 0.2, glowIntensity: 0.55, glowColor: 0x8822dd },
        },
      },
      {
        id: 'outcome',
        name: 'Chronic Phase',
        dayRange: [42, 56],
        description: 'Without treatment, the virus persists and slowly destroys the immune system over years. With antiretroviral therapy, the virus can be controlled.',
        scientificDescription: 'Clinical latency: virus replicates at lower levels. Without ART, progressive CD4+ decline leads to AIDS (<200 cells/μL). With ART, viral suppression to undetectable levels. Latent reservoirs in memory CD4+ cells persist indefinitely.',
        organEffects: {
          kidneys: { inflammation: 0.35, viralLoad: 0.3, damageLevel: 0.2, glowIntensity: 0.4, glowColor: 0x7744aa },
          brain: { inflammation: 0.3, viralLoad: 0.2, damageLevel: 0.15, glowIntensity: 0.35, glowColor: 0x7744aa },
          liver: { inflammation: 0.25, viralLoad: 0.2, damageLevel: 0.15, glowIntensity: 0.3, glowColor: 0x7744aa },
        },
      },
    ],
  },

  ebola: {
    id: 'ebola',
    name: 'Ebola',
    scientificName: 'Ebolavirus (Zaire)',
    description: 'A severe and often fatal hemorrhagic fever virus that attacks blood vessels, the liver, and the immune system, causing massive internal bleeding.',
    color: 0xff2244,
    particleSize: 0.045,
    targetOrgans: ['liver', 'intestines', 'kidneys'],
    symptoms: ['Severe fever', 'Hemorrhaging', 'Vomiting', 'Diarrhea', 'Organ failure', 'Internal bleeding'],
    stages: [
      {
        id: 'entry',
        name: 'Viral Entry',
        dayRange: [0, 2],
        description: 'Ebola enters through broken skin or mucous membranes and infects immune cells called macrophages and dendritic cells.',
        scientificDescription: 'Ebolavirus glycoprotein (GP) binds to lectins and TIM-1 receptors on macrophages and dendritic cells. Macropinocytosis delivers virion to endosomes where cathepsins cleave GP, enabling fusion with NPC1.',
        organEffects: {
          liver: { inflammation: 0.05, viralLoad: 0.1, damageLevel: 0, glowIntensity: 0.15, glowColor: 0xff4466 },
        },
      },
      {
        id: 'replication',
        name: 'Viral Replication',
        dayRange: [2, 4],
        description: 'The virus replicates explosively in the liver and spreads through the bloodstream to other organs.',
        scientificDescription: 'VP35 and VP24 antagonize interferon signaling, crippling innate immunity. Massive viral replication in hepatocytes causes liver necrosis. Infected macrophages disseminate virus to spleen, kidneys, and endothelium.',
        organEffects: {
          liver: { inflammation: 0.45, viralLoad: 0.7, damageLevel: 0.2, glowIntensity: 0.6, glowColor: 0xff2244 },
          intestines: { inflammation: 0.2, viralLoad: 0.35, damageLevel: 0.1, glowIntensity: 0.3, glowColor: 0xff4466 },
          kidneys: { inflammation: 0.15, viralLoad: 0.3, damageLevel: 0.08, glowIntensity: 0.25, glowColor: 0xff4466 },
        },
      },
      {
        id: 'immune_response',
        name: 'Immune Collapse',
        dayRange: [4, 6],
        description: 'Instead of fighting the virus, the immune system goes into overdrive, releasing a flood of inflammatory signals that damage blood vessels throughout the body.',
        scientificDescription: 'Cytokine storm: massive release of TNF-α, IL-1β, IL-6. Infected macrophages release tissue factor, triggering disseminated intravascular coagulation (DIC). Endothelial glycocalyx degradation increases vascular permeability.',
        organEffects: {
          liver: { inflammation: 0.8, viralLoad: 0.85, damageLevel: 0.5, glowIntensity: 0.9, glowColor: 0xff1133 },
          intestines: { inflammation: 0.6, viralLoad: 0.6, damageLevel: 0.35, glowIntensity: 0.65, glowColor: 0xff2244 },
          kidneys: { inflammation: 0.5, viralLoad: 0.55, damageLevel: 0.3, glowIntensity: 0.55, glowColor: 0xff2244 },
        },
      },
      {
        id: 'symptom_onset',
        name: 'Hemorrhagic Phase',
        dayRange: [6, 9],
        description: 'Blood vessels break down causing severe internal and external bleeding. Multiple organs begin to fail as the body loses its ability to clot blood.',
        scientificDescription: 'Consumptive coagulopathy depletes clotting factors. Endothelial necrosis causes vascular leakage and hemorrhage. Hepatic failure impairs coagulation factor synthesis. Acute kidney injury from hypoperfusion and direct viral cytopathic effect.',
        organEffects: {
          liver: { inflammation: 0.95, viralLoad: 0.6, damageLevel: 0.8, glowIntensity: 1.0, glowColor: 0xff0022 },
          intestines: { inflammation: 0.8, viralLoad: 0.5, damageLevel: 0.6, glowIntensity: 0.85, glowColor: 0xff1133 },
          kidneys: { inflammation: 0.7, viralLoad: 0.45, damageLevel: 0.5, glowIntensity: 0.75, glowColor: 0xff1133 },
        },
      },
      {
        id: 'outcome',
        name: 'Critical / Recovery',
        dayRange: [9, 14],
        description: 'Survivors begin a slow recovery as the immune system finally gains control. In fatal cases, multi-organ failure occurs. Survival depends on early supportive care.',
        scientificDescription: 'Survivors develop IgG antibodies against GP and VP40. Resolution requires reversal of DIC and vascular repair. Hepatic regeneration begins. Fatal cases show multi-organ dysfunction syndrome (MODS) with refractory shock.',
        organEffects: {
          liver: { inflammation: 0.4, viralLoad: 0.1, damageLevel: 0.45, glowIntensity: 0.4, glowColor: 0xcc6644 },
          intestines: { inflammation: 0.25, viralLoad: 0.05, damageLevel: 0.3, glowIntensity: 0.25, glowColor: 0xcc6644 },
          kidneys: { inflammation: 0.2, viralLoad: 0.05, damageLevel: 0.25, glowIntensity: 0.2, glowColor: 0xcc6644 },
        },
      },
    ],
  },
};

export const VIRUS_LIST = Object.values(VIRUSES);
