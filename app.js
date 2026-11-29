(() => {
  const specialtiesData = [
    {
      eyebrow: "Specialty 01",
      title: "Nerve & Spine Disorders",
      pageTitle: "Nerve & Spine Disorders: Individualized Homeopathic Care",
      intro: "Nerve and spine-related conditions can significantly affect mobility, comfort, sleep, daily activities, work, and overall quality of life. At Shree Om Homeo Clinic, we provide individualized homeopathic care based on a comprehensive understanding of each patient's symptoms, medical history, previous investigation reports (including MRI, CT scans, blood tests, and biopsy reports where applicable), lifestyle, and overall health profile.",
      sections: [
        {
          heading: "Conditions We Address",
          items: ["Syringomyelia / spinal cord cyst-related symptoms", "Fibromyalgia", "Chronic muscle pain", "Sciatica", "Migraine", "Chronic nerve-related discomfort", "Musculoskeletal pain"]
        },
        {
          heading: "Symptoms Patients May Experience",
          items: ["Back or neck pain", "Muscle stiffness", "Tingling or numbness", "Radiating pain", "Headaches or migraine", "Fatigue", "Sleep disturbance", "Reduced mobility"]
        },
        {
          heading: "Our Approach",
          items: ["Detailed case history", "Understanding the nature, pattern, and progression of symptoms", "Reviewing existing investigations and medical records", "Individualized homeopathic prescription", "Personalized dietary guidance throughout the course of treatment", "Lifestyle and supportive-care guidance", "Periodic monitoring of symptoms and treatment progress"]
        }
      ],
      cta: "Book a Consultation for Nerve & Spine Concerns",
      disclaimer: "The information provided on this website is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Homeopathic treatment outcomes are highly individualized and may vary from patient to patient depending on various medical factors. We do not guarantee a 100% definitive cure for every case. Patients are advised to continue appropriate medical evaluation and treatment under the guidance of qualified healthcare professionals."
    },
    {
      eyebrow: "Specialty 02",
      title: "Skin Tumors & Chronic Skin Diseases",
      pageTitle: "Skin Tumors & Chronic Skin Conditions",
      intro: "Chronic skin conditions and benign growths can affect both physical comfort and confidence. Shree Om Homeo Clinic offers individualized consultations for patients dealing with long-standing skin complaints and certain non-malignant skin growths.",
      sections: [
        {
          heading: "Conditions Covered",
          items: ["Lipoma", "Fibroma", "Neurofibromatosis", "Psoriasis", "Eczema", "Vitiligo", "Multiple benign skin growths"]
        },
        {
          heading: "Common Concerns",
          items: ["Persistent skin lesions", "Itching", "Dryness", "Scaling", "Changes in pigmentation", "Recurrent skin eruptions", "Multiple lumps or growths"]
        },
        {
          heading: "Our Approach",
          items: ["Detailed skin history", "Assessment of symptom patterns", "Review of previous diagnosis and investigations", "Individualized homeopathic consultation", "Monitoring changes over time", "Lifestyle and skin-care guidance"]
        }
      ],
      cta: "Schedule a Skin Health Consultation",
      disclaimer: "The information provided on this website is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Homeopathic treatment outcomes are highly individualized and may vary from patient to patient depending on various medical factors. We do not guarantee a 100% definitive cure for every case. Patients with persistent, changing, rapidly growing, painful, or suspicious skin lesions are advised to seek appropriate evaluation from a qualified healthcare professional."
    },
    {
      eyebrow: "Specialty 03",
      title: "Kidney & Nephrology Disorders",
      pageTitle: "Kidney & Nephrology Support",
      intro: "Kidney disorders require careful monitoring because kidney function can affect the entire body. Our clinic provides individualized supportive consultations for patients with chronic kidney-related concerns, while encouraging appropriate nephrology evaluation and monitoring.",
      sections: [
        {
          heading: "Conditions Mentioned",
          items: ["FSGS (Focal Segmental Glomerulosclerosis)", "Proteinuria", "Nephrotic Syndrome", "Chronic kidney-related concerns"]
        },
        {
          heading: "Common Symptoms & Concerns",
          items: ["Protein in urine", "Swelling of feet or face", "Changes in urine", "Fatigue", "High blood pressure", "Fluid retention"]
        },
        {
          heading: "Our Approach",
          items: ["Medical history", "Previous laboratory reports", "Urine protein results", "Kidney function reports", "Current medications", "Blood pressure", "Symptom progression"]
        },
        {
          heading: "Ongoing Monitoring",
          items: ["Serum creatinine", "eGFR", "Urine protein", "Urine routine examination", "Blood pressure", "Other tests recommended by the treating nephrologist"]
        }
      ],
      cta: "Discuss Your Kidney Health With Us",
      disclaimer: "The information provided on this website is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Homeopathic treatment outcomes are highly individualized and may vary from patient to patient depending on various medical factors. We do not guarantee a 100% definitive cure for every case. Patients with kidney or nephrological conditions are advised to continue appropriate medical evaluation, investigations, and treatment under the guidance of a qualified healthcare professional."
    },
    {
      eyebrow: "Specialty 04",
      title: "Autoimmune & Joint Diseases",
      pageTitle: "Autoimmune & Chronic Joint Disorders",
      intro: "Chronic joint disorders can lead to persistent pain, stiffness, and limitations in everyday activities. Our clinic provides individualized consultations aimed at supporting patients living with long-term musculoskeletal and autoimmune-related conditions.",
      sections: [
        {
          heading: "Conditions",
          items: ["Rheumatoid Arthritis", "Chronic joint stiffness", "Degenerative joint conditions", "Chronic musculoskeletal pain", "Autoimmune-related joint complaints"]
        },
        {
          heading: "Common Symptoms",
          items: ["Morning stiffness", "Joint pain", "Swelling", "Reduced range of movement", "Muscle discomfort", "Difficulty performing daily activities"]
        },
        {
          heading: "Our Approach",
          items: ["Location and nature of pain", "Duration of symptoms", "Stiffness patterns", "Factors that aggravate or relieve symptoms", "Previous diagnosis", "Medical investigations", "Current treatment"]
        },
        {
          heading: "Supportive Care",
          items: ["Appropriate physical activity", "Weight management", "Sleep", "Stress management", "Joint protection", "Physiotherapy when recommended"]
        }
      ],
      cta: "Book a Joint Health Consultation",
      disclaimer: "The information provided on this website is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Homeopathic treatment outcomes are highly individualized and may vary from patient to patient depending on various medical factors. We do not guarantee a 100% definitive cure for every case. Patients with autoimmune or chronic joint conditions are advised to continue appropriate medical evaluation and treatment under the guidance of a qualified healthcare professional."
    },
    {
      eyebrow: "Specialty 05",
      title: "Advanced Gynecology & Breast Disorders",
      pageTitle: "Women's Health: Gynecology & Breast Concerns",
      intro: "Women's health concerns can involve hormonal, reproductive, breast, and gynecological symptoms. At Shree Om Homeo Clinic, consultations are individualized according to the patient's symptoms, history, and existing medical diagnosis.",
      sections: [
        {
          heading: "Conditions / Concerns",
          items: ["Breast cysts", "Fibroadenoma", "Uterine fibroids", "Benign breast lumps", "Selected chronic gynecological complaints"]
        },
        {
          heading: "Common Symptoms",
          items: ["Breast discomfort", "Palpable breast lumps", "Heavy menstrual bleeding", "Pelvic discomfort", "Period-related symptoms", "Abdominal heaviness"]
        },
        {
          heading: "Our Approach",
          items: ["Detailed menstrual history", "Reproductive history", "Previous ultrasound / mammography reports", "Previous diagnosis", "Symptom assessment", "Individualized treatment planning"]
        }
      ],
      important: "Every new breast lump requires appropriate medical evaluation. Ultrasound, mammography, biopsy, or specialist consultation may be necessary depending on age and clinical findings.",
      cta: "Book a Women's Health Consultation",
      disclaimer: "The information provided on this website is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Homeopathic treatment outcomes are highly individualized and may vary from patient to patient depending on various medical factors. We do not guarantee a 100% definitive cure for every case. Patients with breast or gynecological concerns are advised to undergo appropriate medical evaluation and investigations as recommended by a qualified healthcare professional."
    },
    {
      eyebrow: "Specialty 06",
      title: "Female Oncological Support",
      pageTitle: "Supportive Care for Women With Cancer",
      intro: "Cancer treatment can be physically and emotionally demanding. Shree Om Homeo Clinic provides supportive, individualized care for patients who are undergoing or have completed conventional cancer treatment.",
      sections: [
        {
          heading: "Areas of Support",
          items: ["Breast cancer supportive care", "Cervical cancer supportive care", "Uterine fibroids", "Treatment-related discomfort", "General wellbeing", "Symptom support", "Quality-of-life concerns"]
        },
        {
          heading: "Our Approach",
          items: ["Current cancer diagnosis", "Treatment history (surgery, chemotherapy, radiation therapy)", "Current medications", "Symptoms and treatment-related concerns", "Overall wellbeing"]
        }
      ],
      important: "Our Philosophy: Supportive care. Compassionate listening. Personalized attention.",
      cta: "Schedule a Supportive Care Consultation",
      disclaimer: "The information provided on this website is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Homeopathic treatment outcomes are highly individualized and may vary from patient to patient depending on various medical factors. We do not guarantee a 100% definitive cure for every case. Homeopathic care, where chosen, should be considered complementary or supportive care and should not replace oncology evaluation or recommended cancer treatments such as surgery, chemotherapy, radiation therapy, immunotherapy, or targeted therapy."
    },
    {
      eyebrow: "Specialty 07",
      title: "Chronic Ophthalmology & Vision Care",
      pageTitle: "Chronic Eye & Vision Support",
      intro: "Vision problems can significantly affect education, work, mobility, and quality of life. Our clinic provides supportive consultations for selected chronic eye and vision-related concerns.",
      sections: [
        {
          heading: "Areas Mentioned",
          items: ["Amblyopia / Lazy Eye", "Low vision support", "Chronic vision concerns", "Retinal health support", "Retinal Detachment", "Diabetic Retinopathy"]
        },
        {
          heading: "Common Concerns",
          items: ["Reduced vision", "Difficulty seeing clearly", "Visual fatigue", "Long-standing vision problems", "Difficulty with daily visual activities"]
        },
        {
          heading: "Our Approach",
          items: ["Previous ophthalmology diagnosis", "Eye examination reports", "Duration of symptoms", "Current treatment", "Visual difficulties", "Existing investigations"]
        }
      ],
      important: "Eye conditions require appropriate ophthalmological evaluation. Sudden loss of vision, flashes of light, new floaters, severe eye pain, or other acute visual changes require urgent eye-care assessment.",
      cta: "Discuss Your Vision Concerns",
      disclaimer: "The information provided on this website is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Homeopathic treatment outcomes are highly individualized and may vary from patient to patient depending on various medical factors. We do not guarantee a 100% definitive cure for every case. Patients with eye or vision-related conditions are advised to continue appropriate ophthalmological evaluation and treatment under the guidance of a qualified eye-care professional."
    },
    {
      eyebrow: "Specialty 08",
      title: "Cancer Pain Management & Palliative Support",
      pageTitle: "Cancer Pain Management & Supportive Palliative Care",
      intro: "Living with advanced cancer can involve pain, fatigue, emotional stress, and other symptoms that affect quality of life. Our clinic focuses on compassionate supportive care for patients alongside their oncology and palliative-care teams.",
      sections: [
        {
          heading: "Areas of Support",
          items: ["Cancer-related pain", "Chronic discomfort", "Treatment-related symptoms", "Quality-of-life concerns", "Emotional wellbeing", "Support for caregivers"]
        },
        {
          heading: "Our Approach",
          items: ["Nature and severity of pain", "Location and duration", "Current cancer treatment", "Existing pain medication", "Sleep and appetite", "Daily activities", "Emotional wellbeing"]
        },
        {
          heading: "Multidisciplinary Care",
          items: ["Oncology care", "Palliative medicine", "Pain specialists", "Physiotherapy", "Psychological support", "Appropriate prescribed medications"]
        }
      ],
      important: "Homeopathy should not replace opioid pain medicines, cancer treatment, palliative medicine, or emergency care when these are required. Our goal is to provide compassionate complementary support alongside appropriate medical care.",
      cta: "Talk to Our Supportive Care Team",
      disclaimer: "The information provided on this website is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Homeopathic treatment outcomes are highly individualized and may vary from patient to patient depending on various medical factors. We do not guarantee a 100% definitive cure for every case. Homeopathic care should be considered complementary or supportive care and should not replace oncology treatment, prescribed pain management, palliative care, or emergency medical care when required."
    },
    {
      eyebrow: "Specialty 09",
      title: "Heart & Cardio-Metabolic Disorders",
      pageTitle: "Heart & Cardio-Metabolic Health",
      intro: "Long-term conditions such as hypertension, diabetes, and high cholesterol require consistent monitoring and lifestyle management. Shree Om Homeo Clinic offers individualized supportive consultations focused on overall health and long-term wellbeing.",
      sections: [
        {
          heading: "Conditions / Concerns",
          items: ["Hypertension / High Blood Pressure", "Type 2 Diabetes", "High Cholesterol", "Metabolic health concerns", "Lifestyle-related health issues"]
        },
        {
          heading: "Important Health Parameters",
          items: ["Blood pressure", "Blood glucose", "HbA1c", "Cholesterol", "Weight", "Kidney function", "Other cardiovascular risk factors"]
        },
        {
          heading: "Lifestyle Support",
          items: ["Balanced nutrition", "Physical activity", "Weight management", "Sleep", "Stress management", "Avoiding tobacco", "Limiting alcohol"]
        }
      ],
      important: "Hypertension and diabetes can cause serious complications even when symptoms are absent. Prescribed medicines should not be stopped or changed without consulting the treating physician.",
      cta: "Book a Cardio-Metabolic Health Consultation",
      disclaimer: "The information provided on this website is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Homeopathic treatment outcomes are highly individualized and may vary from patient to patient depending on various medical factors. We do not guarantee a 100% definitive cure for every case. Patients with heart, blood pressure, diabetes, or other cardio-metabolic conditions are advised to continue regular medical monitoring and treatment under the guidance of a qualified healthcare professional and should not stop prescribed medication without medical advice."
    },
    {
      eyebrow: "Specialty 10",
      title: "Neurological & Mental Health Disorders",
      pageTitle: "Neurological & Mental Health Disorders: Individualized Supportive Care",
      intro: "Neurological and mental health conditions can significantly affect memory, concentration, mood, sleep, behavior, mobility, daily activities, relationships, and overall quality of life. At Shree Om Homeo Clinic, we provide individualized homeopathic care based on a comprehensive understanding of each patient's symptoms, medical history, previous investigation reports (including MRI, CT scans, EEG, blood tests, psychological or psychiatric assessment reports, and other relevant medical records where applicable), lifestyle, emotional wellbeing, and overall health profile.",
      sections: [
        {
          heading: "Conditions & Concerns",
          items: ["Epilepsy and seizure disorders", "Parkinson's disease", "Anxiety disorders", "Depression", "Autism Spectrum Disorders", "Sleep disorders", "Other selected chronic neurological and mental health concerns"]
        },
        {
          heading: "Our Consultation Focuses On",
          items: ["Detailed case history", "Understanding the nature, pattern, duration, and progression of symptoms", "Reviewing previous investigations and medical records", "Understanding emotional, behavioral, and lifestyle factors", "Individualized homeopathic prescription", "Personalized dietary guidance throughout the course of treatment", "Lifestyle and supportive-care guidance", "Periodic monitoring of symptoms and treatment progress"]
        }
      ],
      cta: "Book a Consultation for Neurological & Mental Health Concerns",
      disclaimer: "The information provided on this website is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Homeopathic treatment outcomes are highly individualized and may vary from patient to patient depending on various medical factors. We do not guarantee a 100% definitive cure for every case. Patients with neurological or mental health conditions are advised to continue appropriate medical evaluation and treatment under the guidance of qualified healthcare professionals and should not stop or modify prescribed medication without consulting their treating doctor."
    },
    {
      eyebrow: "Specialty 11",
      title: "Chronic Respiratory & Pulmonary Disorders",
      pageTitle: "Chronic Respiratory & Pulmonary Disorders",
      intro: "Chronic respiratory conditions can affect breathing, exercise tolerance, sleep, energy levels, daily activities, and overall quality of life. At Shree Om Homeo Clinic, we provide individualized supportive homeopathic care based on a comprehensive understanding of the patient's respiratory symptoms, medical history, previous investigations, treatment history, lifestyle, environmental exposure, and overall health profile.",
      sections: [
        {
          heading: "Conditions & Concerns",
          items: ["Pulmonary fibrosis / lung fibrosis", "Chronic respiratory congestion", "Respiratory edema-related concerns", "Pulmonary embolism-related history", "Thrombotic conditions", "Allergic asthma", "Chronic respiratory complaints"]
        },
        {
          heading: "Relevant Reports",
          items: ["Chest X-ray", "HRCT / CT chest", "Pulmonary function tests", "Blood tests", "Oxygen saturation records", "Previous pulmonology reports"]
        }
      ],
      cta: "Request an appointment",
      disclaimer: "Serious respiratory conditions, including pulmonary fibrosis, pulmonary embolism, and significant breathing difficulty, require appropriate specialist medical care. Homeopathic care should not replace pulmonology treatment or emergency medical attention."
    },
    {
      eyebrow: "Specialty 12",
      title: "Gastrointestinal & Liver Disorders",
      pageTitle: "Gastrointestinal & Liver Disorders",
      intro: "Digestive and liver-related conditions can affect digestion, appetite, energy levels, bowel habits, nutrition, and overall quality of life. At Shree Om Homeo Clinic, we provide individualized homeopathic care based on the patient's digestive symptoms, medical history, previous investigations, medication history, dietary habits, lifestyle, and overall health profile.",
      sections: [
        {
          heading: "Conditions & Concerns",
          items: ["Fatty Liver", "Irritable Bowel Syndrome (IBS)", "Chronic Gastritis", "Peptic Ulcers", "Ulcerative Colitis", "Chronic digestive complaints"]
        },
        {
          heading: "Relevant Reports",
          items: ["Liver function tests", "Ultrasound abdomen", "CT / MRI where applicable", "Endoscopy / colonoscopy", "Blood tests", "Stool investigations", "Biopsy reports where applicable"]
        }
      ],
      cta: "Request an appointment",
      disclaimer: "Patients with liver disease, ulcers, inflammatory bowel disease, gastrointestinal bleeding, or severe digestive symptoms should seek appropriate evaluation and treatment from a qualified gastroenterologist or healthcare professional."
    },
    {
      eyebrow: "Specialty 13",
      title: "Endocrine & Metabolic Disorders",
      pageTitle: "Endocrine & Metabolic Disorders",
      intro: "Hormonal and metabolic conditions can influence energy, weight, metabolism, mood, menstrual health, blood sugar, and overall wellbeing. At Shree Om Homeo Clinic, we provide individualized supportive care based on a comprehensive understanding of the patient's symptoms, medical history, hormonal investigations, previous treatment, dietary habits, lifestyle, and overall health profile.",
      sections: [
        {
          heading: "Conditions & Concerns",
          items: ["Hypothyroidism", "Hyperthyroidism", "PCOD / PCOS", "Insulin resistance", "Pre-diabetes", "Selected metabolic concerns"]
        },
        {
          heading: "Relevant Reports",
          items: ["TSH", "T3 / T4", "HbA1c", "Blood glucose", "Insulin levels where indicated", "Hormonal investigations", "Ultrasound reports where applicable"]
        }
      ],
      cta: "Request an appointment",
      disclaimer: "Patients with endocrine disorders should continue appropriate medical evaluation and monitoring under the guidance of a qualified physician or endocrinologist. Prescribed thyroid, diabetes, or other hormonal medication should not be stopped without medical advice."
    },
    {
      eyebrow: "Specialty 14",
      title: "Gallbladder & Pancreatic Diseases",
      pageTitle: "Gallbladder & Pancreatic Disorders",
      intro: "Gallbladder and pancreatic conditions can cause abdominal pain, digestive difficulties, nausea, appetite changes, and other symptoms that may require careful medical evaluation. At Shree Om Homeo Clinic, we provide individualized supportive care based on the patient's symptoms, medical history, previous investigations, treatment history, dietary habits, lifestyle, and overall health profile.",
      sections: [
        {
          heading: "Conditions & Concerns",
          items: ["Gallbladder stones / Cholelithiasis", "Gallbladder-related discomfort", "Chronic pancreatitis", "Digestive concerns associated with gallbladder or pancreatic conditions"]
        },
        {
          heading: "Relevant Reports",
          items: ["Ultrasound", "CT abdomen", "MRI / MRCP", "Liver and pancreatic blood tests", "Previous specialist reports"]
        }
      ],
      cta: "Request an appointment",
      disclaimer: "Gallstones, pancreatitis, severe abdominal pain, jaundice, vomiting, or other acute symptoms may require urgent medical or surgical evaluation. Homeopathic care should not replace necessary specialist treatment."
    },
    {
      eyebrow: "Specialty 15",
      title: "Hair & Scalp Disorders",
      pageTitle: "Hair & Scalp Disorders",
      intro: "Hair loss and chronic scalp conditions can affect appearance, confidence, emotional wellbeing, and quality of life. At Shree Om Homeo Clinic, we provide individualized homeopathic care based on a comprehensive understanding of the patient's hair and scalp symptoms, medical history, previous investigations, nutritional factors, lifestyle, stress, and overall health profile.",
      sections: [
        {
          heading: "Conditions & Concerns",
          items: ["Alopecia Areata", "Male Pattern Hair Loss", "Female Pattern Hair Loss", "Seborrheic Dermatitis", "Chronic scalp concerns", "Excessive hair shedding"]
        },
        {
          heading: "Relevant Assessment",
          items: ["Detailed hair-loss history", "Scalp examination", "Blood tests where appropriate", "Thyroid investigations", "Iron / nutritional assessments where relevant", "Previous dermatology reports"]
        }
      ],
      cta: "Request an appointment",
      disclaimer: "Persistent, sudden, patchy, or severe hair loss should be evaluated to identify possible underlying medical, hormonal, nutritional, autoimmune, or dermatological causes."
    },
    {
      eyebrow: "Specialty 16",
      title: "Pediatric & Child Health Disorders",
      pageTitle: "Pediatric & Child Health Disorders",
      intro: "Children's health concerns require age-appropriate assessment, careful observation, and individualized attention. At Shree Om Homeo Clinic, we provide supportive homeopathic consultations based on the child's symptoms, developmental history, medical history, previous investigations, dietary habits, sleep, lifestyle, family history, and overall health profile.",
      sections: [
        {
          heading: "Areas of Concern",
          items: ["Recurrent tonsillitis", "Adenoid-related concerns", "Bed-wetting", "ADHD", "Behavioral concerns", "Sleep difficulties", "Recurrent infections", "General health and wellbeing"]
        },
        {
          heading: "Our Consultation Includes",
          items: ["Detailed child health history", "Birth and developmental history", "Previous medical records", "Blood and other relevant investigations", "Dietary assessment", "Sleep pattern", "School and behavioral history where relevant", "Individualized care plan", "Parent guidance"]
        }
      ],
      cta: "Request an appointment",
      disclaimer: "Children should receive appropriate pediatric evaluation and care. Homeopathic care should not replace recommended vaccinations, prescribed medication, developmental assessment, emergency care, or specialist treatment."
    },
    {
      eyebrow: "Specialty 17",
      title: "Male Reproductive & Urinary Health",
      pageTitle: "Male Reproductive & Urinary Health",
      intro: "Male reproductive and urinary conditions can affect urinary function, sexual wellbeing, reproductive health, confidence, and overall quality of life. At Shree Om Homeo Clinic, we provide individualized supportive care based on the patient's symptoms, medical and reproductive history, previous investigations, lifestyle, dietary habits, and overall health profile.",
      sections: [
        {
          heading: "Conditions & Concerns",
          items: ["Benign Prostatic Hyperplasia (BPH)", "Prostate enlargement-related urinary symptoms", "Varicocele", "Hydrocele", "Low sperm count", "Selected male fertility concerns"]
        },
        {
          heading: "Relevant Reports",
          items: ["PSA where appropriate", "Ultrasound", "Semen analysis", "Hormonal investigations", "Urine tests", "Urological reports", "Other relevant investigations"]
        }
      ],
      cta: "Request an appointment",
      disclaimer: "Patients with urinary difficulties, prostate symptoms, fertility concerns, or scrotal swelling should receive appropriate evaluation from a qualified urologist, andrologist, or fertility specialist where required."
    },
    {
      eyebrow: "Specialty 18",
      title: "ENT & Chronic Allergies",
      pageTitle: "ENT & Chronic Allergies",
      intro: "Chronic ENT and allergy-related conditions can affect breathing, sleep, hearing, concentration, daily activities, and overall quality of life. At Shree Om Homeo Clinic, we provide individualized homeopathic care based on a detailed understanding of the patient's symptoms, medical history, previous ENT investigations, allergy history, environmental exposure, lifestyle, and overall health profile.",
      sections: [
        {
          heading: "Conditions & Concerns",
          items: ["Chronic sinusitis", "Deviated nasal septum-related concerns", "Chronic tinnitus", "Seasonal allergies", "Recurrent ENT complaints", "Nasal congestion"]
        },
        {
          heading: "Relevant Reports",
          items: ["ENT examination", "CT sinus", "Hearing tests / audiometry", "Allergy testing where applicable", "Previous ENT reports"]
        }
      ],
      cta: "Request an appointment",
      disclaimer: "Persistent hearing loss, severe sinus symptoms, recurrent infections, sudden tinnitus with hearing loss, or other significant ENT symptoms should be evaluated by a qualified ENT specialist."
    },
    {
      eyebrow: "Specialty 19",
      title: "Rehabilitation & Geriatric Care",
      pageTitle: "Rehabilitation & Geriatric Care",
      intro: "Age-related health concerns can affect mobility, memory, independence, energy levels, sleep, and everyday functioning. At Shree Om Homeo Clinic, we provide supportive individualized care based on the patient's medical history, current symptoms, previous investigations, medications, mobility, lifestyle, nutritional status, and overall health profile.",
      sections: [
        {
          heading: "Areas of Concern",
          items: ["Age-related bone and joint concerns", "Osteoporosis", "Memory concerns", "Early cognitive decline", "Chronic fatigue", "Reduced mobility", "General geriatric health concerns"]
        },
        {
          heading: "Our Consultation Focuses On",
          items: ["Comprehensive medical history", "Medication review", "Previous investigations", "Bone health reports", "Mobility and activity assessment", "Dietary and nutritional guidance", "Sleep assessment", "Family / caregiver input where appropriate", "Regular follow-up"]
        }
      ],
      cta: "Request an appointment",
      disclaimer: "Older adults with memory loss, falls, fractures, sudden confusion, severe weakness, or other significant changes in health should receive appropriate medical evaluation and specialist care."
    },
    {
      eyebrow: "Specialty 20",
      title: "Lifestyle & Addiction Support",
      pageTitle: "Lifestyle, Sleep & Addiction Support",
      intro: "Lifestyle factors can have a significant impact on sleep, weight, energy, emotional wellbeing, metabolic health, and overall quality of life. At Shree Om Homeo Clinic, we provide individualized supportive consultations focused on understanding each patient's lifestyle, dietary habits, sleep patterns, stress levels, health history, previous treatment, and overall health profile.",
      sections: [
        {
          heading: "Areas of Support",
          items: ["Chronic insomnia / sleep concerns", "Sleep-related difficulties", "Weight management support", "Lifestyle-related health concerns", "Tobacco de-addiction support", "Alcohol de-addiction support", "Healthy routine development"]
        },
        {
          heading: "Our Approach",
          items: ["Detailed lifestyle assessment", "Sleep history", "Dietary assessment", "Physical activity", "Stress and emotional wellbeing", "Substance-use history where relevant", "Existing medical conditions", "Previous treatment", "Personalized dietary guidance", "Lifestyle planning", "Regular progress monitoring"]
        }
      ],
      cta: "Request an appointment",
      disclaimer: "Addiction can be a serious medical condition and may require structured treatment from qualified addiction specialists, psychiatrists, psychologists, or rehabilitation services. Homeopathic care should not replace medically recommended addiction treatment or emergency care."
    }
  ];

  const casesData = [
    {
      eyebrow: "Case 01 · Respiratory",
      title: "Pulmonary Fibrosis (Lung Fibrosis)",
      meta: "Patient: Male, 58 years",
      image: "assets/img/cases/01-pulmonary-fibrosis.webp",
      imageAlt: "Normal lungs compared with lungs affected by Idiopathic Pulmonary Fibrosis",
      concern: "Persistent cough, breathlessness and reduced exercise tolerance.",
      treatmentFocus: "Individualized supportive care alongside prescribed respiratory treatment.",
      followUp: "Document changes in breathing symptoms, activity tolerance and quality of life."
    },
    {
      eyebrow: "Case 02 · Nerve & Muscle",
      title: "Fibromyalgia",
      meta: "Patient: Female, 42 years",
      image: "assets/img/cases/02-fibromyalgia.webp",
      imageAlt: "Fibromyalgia tender points and widespread muscle pain diagram",
      concern: "Widespread body pain, fatigue, disturbed sleep and muscle tenderness.",
      treatmentFocus: "Individualized supportive care and symptom management.",
      followUp: "Track pain severity, sleep quality and daily functioning."
    },
    {
      eyebrow: "Case 03 · ENT & Allergies",
      title: "Chronic Allergic Rhinitis",
      meta: "Patient: Male, 29 years",
      image: "assets/img/cases/03-allergic-rhinitis.webp",
      imageAlt: "Allergic Rhinitis triggers diagram showing dust, pollen, and pet hair",
      concern: "Frequent sneezing, nasal congestion, watery nose and pollen sensitivity.",
      treatmentFocus: "Individualized supportive care and identification of allergy triggers.",
      followUp: "Monitor frequency of symptoms, sleep and impact on daily activities."
    },
    {
      eyebrow: "Case 04 · Ophthalmology",
      title: "Pterygium (Eye Condition)",
      meta: "Patient: Female, 46 years",
      image: "assets/img/cases/04-pterygium.webp",
      imageAlt: "Pterygium diagram showing abnormal growth of the conjunctiva on the cornea",
      concern: "Eye redness, irritation, watering and visible tissue growth.",
      treatmentFocus: "Ophthalmologist-led assessment and appropriate eye care.",
      followUp: "Monitor irritation and changes in the growth through eye examinations."
    },
    {
      eyebrow: "Case 05 · Kidney & Nephrology",
      title: "Nephrotic Syndrome",
      meta: "Patient: Male child, 8 years",
      image: "assets/img/cases/05-nephrotic-syndrome.webp",
      imageAlt: "Nephrotic Syndrome diagram showing glomerulus filtration and protein leaking in urine",
      concern: "The patient had a history of swelling around the eyes and feet, protein in urine and other symptoms associated with kidney-related complications.",
      treatmentFocus: "A detailed medical history and existing investigation reports were reviewed. Management of nephrotic syndrome requires specialist nephrology care, prescribed treatment and regular monitoring of urine protein, kidney function and fluid status.",
      followUp: "Important parameters include urine protein levels, swelling, blood pressure, kidney function and frequency of relapse."
    },
    {
      eyebrow: "Case 06 · Nerve & Spine",
      title: "Syringomyelia (Syrinx)",
      meta: "Patient: Female, 34 years",
      image: "assets/img/cases/06-syringomyelia.webp",
      imageAlt: "Syringomyelia (Syrinx) spinal cord diagram",
      concern: "The patient presented with a history of neck and back discomfort, altered sensations and neurological symptoms requiring specialist evaluation.",
      treatmentFocus: "The medical history and MRI findings were reviewed to understand the location and extent of the spinal cord syrinx. Neurological and neurosurgical evaluation is essential to determine appropriate management.",
      followUp: "Follow-up should document neurological examination findings, changes in sensation, muscle strength, pain and MRI findings where indicated."
    }
  ];

  const modal = document.getElementById("detail-modal");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalFoot = document.getElementById("modal-foot");
  const concernSelect = document.getElementById("f-concern");
  let lastTrigger = null;

  function openModal({ eyebrow, title, bodyHtml, footHtml }) {
    if (!modal) return;
    lastTrigger = document.activeElement;
    modalEyebrow.textContent = eyebrow;
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml;
    modalFoot.innerHTML = footHtml || "";
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal__close")?.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  const specialtyImages = [
    "assets/img/specialties/01-nerve-spine.webp",
    "assets/img/specialties/02-skin-tumors.webp",
    "assets/img/specialties/03-kidney-nephrology.webp",
    "assets/img/specialties/04-autoimmune-joint.webp",
    "assets/img/specialties/05-gynecology-breast.svg",
    "assets/img/specialties/06-female-oncology.webp",
    "assets/img/specialties/07-ophthalmology-vision.webp",
    "assets/img/specialties/08-cancer-pain-palliative.webp",
    "assets/img/specialties/09-heart-cardio-metabolic.webp",
    "assets/img/specialties/10-neurology-mental-health.svg",
    "assets/img/specialties/11-respiratory-pulmonary.webp",
    "assets/img/specialties/12-gastrointestinal-liver.webp",
    "assets/img/specialties/13-endocrine-metabolic.svg",
    "assets/img/specialties/14-gallbladder-pancreatic.webp",
    "assets/img/specialties/15-hair-scalp.svg",
    "assets/img/specialties/16-pediatric-child-health.webp",
    "assets/img/specialties/17-male-reproductive-urinary.webp",
    "assets/img/specialties/18-ent-allergies.svg",
    "assets/img/specialties/19-rehabilitation-geriatric.svg",
    "assets/img/specialties/20-lifestyle-addiction.svg"
  ];

  function openSpecialtyModal(index) {
    const item = specialtiesData[index];
    if (!item) return;
    const imgSrc = specialtyImages[index];
    const mediaHtml = imgSrc ? `<figure class="modal__media"><img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(item.title)}" width="800" height="600"></figure>` : "";
    const sectionsHtml = item.sections
      .map(
        (sec) => `
          <h3><strong>${escapeHtml(sec.heading)}</strong></h3>
          <ul>${sec.items.map((li) => `<li>${escapeHtml(li)}</li>`).join("")}</ul>
        `
      )
      .join("");
    const importantHtml = item.important ? `<p class="modal__note"><strong>Important:</strong> ${escapeHtml(item.important)}</p>` : "";
    const disclaimerHtml = item.disclaimer ? `<p class="modal__disclaimer"><strong>Medical Disclaimer:</strong> ${escapeHtml(item.disclaimer)}</p>` : "";
    openModal({
      eyebrow: item.eyebrow,
      title: item.pageTitle || item.title,
      bodyHtml: `${mediaHtml}<p>${escapeHtml(item.intro)}</p>${sectionsHtml}${importantHtml}${disclaimerHtml}`,
      footHtml: `
        <button class="btn btn--primary" type="button" id="modal-book-btn">${escapeHtml(item.cta || "Request an appointment")}</button>
        <button class="btn btn--secondary" type="button" id="modal-close-btn">Close</button>
      `
    });
    document.getElementById("modal-book-btn")?.addEventListener("click", () => {
      const apptSection = document.getElementById("appointment");
      if (apptSection) {
        if (concernSelect) concernSelect.value = item.title;
        closeModal();
        apptSection.scrollIntoView();
        document.getElementById("f-name")?.focus();
      } else {
        window.location.href = `index.html?concern=${encodeURIComponent(item.title)}#appointment`;
      }
    });
    document.getElementById("modal-close-btn")?.addEventListener("click", closeModal);
  }

  document.querySelectorAll("[data-open-specialty]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openSpecialtyModal(Number(btn.getAttribute("data-open-specialty")));
    });
  });

  const detailRoot = document.getElementById("specialty-detail");
  if (detailRoot) {
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get("id");
    const idx = idParam && /^\d+$/.test(idParam)
      ? Math.max(0, Math.min(specialtiesData.length - 1, Number(idParam) - 1))
      : 0;
    const item = specialtiesData[idx];
    const imgSrc = specialtyImages[idx];
    document.title = `${item.title} · Shree OM Homeo Clinic`;
    document.getElementById("detail-eyebrow").textContent = item.eyebrow;
    document.getElementById("detail-title").textContent = item.pageTitle || item.title;
    document.getElementById("detail-media").innerHTML = `<img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(item.title)}" width="800" height="600">`;
    document.getElementById("detail-intro").textContent = item.intro;
    document.getElementById("detail-important").innerHTML = item.important
      ? `<p class="detail-note"><strong>Important:</strong> ${escapeHtml(item.important)}</p>`
      : "";
    const ctaEl = document.getElementById("detail-cta");
    ctaEl.textContent = item.cta || "Request an appointment";
    ctaEl.href = `index.html?concern=${encodeURIComponent(item.title)}#appointment`;
    document.getElementById("detail-sections").innerHTML = item.sections
      .map(
        (sec) => `
          <div class="detail-card">
            <h2><strong>${escapeHtml(sec.heading)}</strong></h2>
            <ul>${sec.items.map((li) => `<li>${escapeHtml(li)}</li>`).join("")}</ul>
          </div>
        `
      )
      .join("");
    document.getElementById("detail-disclaimer").innerHTML = `<strong>Medical Disclaimer:</strong> ${escapeHtml(item.disclaimer)}`;

    const prevIdx = idx > 0 ? idx - 1 : null;
    const nextIdx = idx < specialtiesData.length - 1 ? idx + 1 : null;
    document.getElementById("detail-pager").innerHTML = `
      ${prevIdx !== null ? `<a href="specialty.html?id=${prevIdx + 1}">&larr; ${escapeHtml(specialtiesData[prevIdx].title)}</a>` : `<span></span>`}
      ${nextIdx !== null ? `<a href="specialty.html?id=${nextIdx + 1}">${escapeHtml(specialtiesData[nextIdx].title)} &rarr;</a>` : `<span></span>`}
    `;
  }

  const caseDetailRoot = document.getElementById("case-detail");
  if (caseDetailRoot) {
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get("id");
    const idx = idParam && /^\d+$/.test(idParam)
      ? Math.max(0, Math.min(casesData.length - 1, Number(idParam) - 1))
      : 0;
    const item = casesData[idx];
    document.title = `${item.title} · Shree OM Homeo Clinic`;
    document.getElementById("case-eyebrow").textContent = item.eyebrow;
    document.getElementById("case-title").textContent = item.title;
    document.getElementById("case-meta").textContent = item.meta;

    const cardsEl = document.getElementById("case-cards");
    if (item.concern) {
      cardsEl.innerHTML = `
        <div class="detail-card"><h2><strong>Concern</strong></h2><p>${escapeHtml(item.concern)}</p></div>
        <div class="detail-card"><h2><strong>Treatment focus</strong></h2><p>${escapeHtml(item.treatmentFocus)}</p></div>
        <div class="detail-card"><h2><strong>Follow-up</strong></h2><p>${escapeHtml(item.followUp)}</p></div>
      `;
    } else {
      cardsEl.innerHTML = `<div class="detail-card"><h2><strong>Case summary</strong></h2><p>${escapeHtml(item.summary)}</p></div>`;
    }

    const mediaCol = document.getElementById("case-media-col");
    const mediaEl = document.getElementById("case-media");
    if (item.image) {
      mediaEl.innerHTML = `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt || item.title)}">`;
    } else if (mediaCol) {
      mediaCol.hidden = true;
    }

    const prevIdx = idx > 0 ? idx - 1 : null;
    const nextIdx = idx < casesData.length - 1 ? idx + 1 : null;
    document.getElementById("case-pager").innerHTML = `
      ${prevIdx !== null ? `<a href="case.html?id=${prevIdx + 1}">&larr; ${escapeHtml(casesData[prevIdx].title)}</a>` : `<span></span>`}
      ${nextIdx !== null ? `<a href="case.html?id=${nextIdx + 1}">${escapeHtml(casesData[nextIdx].title)} &rarr;</a>` : `<span></span>`}
    `;
  }

  const urlParams = new URLSearchParams(window.location.search);
  const openParam = urlParams.get("open");
  if (openParam !== null && /^\d+$/.test(openParam)) {
    const idx = Number(openParam);
    if (idx >= 0 && idx < specialtiesData.length) {
      openSpecialtyModal(idx);
    }
  }

  if (concernSelect) {
    const preselected = urlParams.get("concern");
    if (preselected) {
      concernSelect.value = preselected;
    }

    const wrap = document.createElement("div");
    wrap.className = "cselect";
    concernSelect.parentNode.insertBefore(wrap, concernSelect);
    wrap.appendChild(concernSelect);
    concernSelect.hidden = true;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cselect__btn";
    btn.setAttribute("aria-haspopup", "listbox");
    btn.setAttribute("aria-expanded", "false");
    const labelSpan = document.createElement("span");
    labelSpan.textContent = concernSelect.options[concernSelect.selectedIndex]?.text || "Other / not sure";
    btn.appendChild(labelSpan);
    btn.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>');

    const list = document.createElement("ul");
    list.className = "cselect__list";
    list.setAttribute("role", "listbox");
    list.hidden = true;

    Array.from(concernSelect.options).forEach((opt) => {
      const li = document.createElement("li");
      li.className = "cselect__opt";
      li.setAttribute("role", "option");
      li.dataset.value = opt.value;
      li.textContent = opt.text;
      li.setAttribute("aria-selected", opt.selected ? "true" : "false");
      li.addEventListener("click", () => {
        concernSelect.value = opt.value;
        labelSpan.textContent = opt.text;
        list.querySelectorAll(".cselect__opt").forEach((el) => el.setAttribute("aria-selected", el === li ? "true" : "false"));
        closeList();
      });
      list.appendChild(li);
    });

    function openList() {
      list.hidden = false;
      wrap.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
    }
    function closeList() {
      list.hidden = true;
      wrap.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    }

    btn.addEventListener("click", () => (list.hidden ? openList() : closeList()));
    document.addEventListener("click", (e) => {
      if (!wrap.contains(e.target)) closeList();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !list.hidden) {
        closeList();
        btn.focus();
      }
    });

    wrap.appendChild(btn);
    wrap.appendChild(list);

    const parentForm = concernSelect.closest("form");
    const dateInput = document.getElementById("f-date");
    const timeSelect = document.getElementById("f-time");

    if (dateInput) {
      dateInput.min = new Date().toISOString().split("T")[0];
    }

    const GCAL_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwmfArtlYd8N1pDTKaNZ1-KwA3B0zk3oCltfa6Ostraxer8lSa9bgwgerb0Wf8eOYUL2A/exec";

    parentForm?.addEventListener("submit", () => {
      const name = document.getElementById("f-name")?.value.trim() || "";
      const phone = document.getElementById("f-phone")?.value.trim() || "";
      const email = document.getElementById("f-email")?.value.trim() || "";
      const date = dateInput?.value || "";
      const time = timeSelect?.value || "10:00";
      const concern = concernSelect.value || "Consultation";
      const reason = document.getElementById("f-reason")?.value.trim() || "";

      if (name && phone && email && date && reason) {
        const payload = new URLSearchParams({
          fullName: name,
          phone,
          email,
          preferredDate: date,
          preferredTime: time,
          concern,
          reason
        });
        fetch(GCAL_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          body: payload
        }).catch(() => {});
      }
    }, true);

    parentForm?.addEventListener("reset", () => {
      setTimeout(() => {
        labelSpan.textContent = concernSelect.options[concernSelect.selectedIndex]?.text || "Other / not sure";
        list.querySelectorAll(".cselect__opt").forEach((el, idx) => {
          el.setAttribute("aria-selected", idx === concernSelect.selectedIndex ? "true" : "false");
        });
      }, 0);
    });
  }

  document.querySelectorAll("[data-open-case]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = casesData[Number(btn.getAttribute("data-open-case"))];
      if (!item) return;
      const mediaHtml = item.image
        ? `<figure class="modal__media modal__media--case"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt || item.title)}"></figure>`
        : "";
      const bodyDetails = item.concern
        ? `
          <p><strong>${escapeHtml(item.meta)}</strong></p>
          <p><strong>Concern:</strong> ${escapeHtml(item.concern)}</p>
          <p><strong>Treatment focus:</strong> ${escapeHtml(item.treatmentFocus)}</p>
          <p><strong>Follow-up:</strong> ${escapeHtml(item.followUp)}</p>
        `
        : `<p><strong>${escapeHtml(item.meta)}</strong></p><p>${escapeHtml(item.summary)}</p>`;
      openModal({
        eyebrow: item.eyebrow,
        title: item.title,
        bodyHtml: `${mediaHtml}${bodyDetails}`,
        footHtml: `
          <a class="btn btn--primary" href="#appointment" id="modal-case-book">Request an appointment</a>
          <button class="btn btn--secondary" type="button" id="modal-case-close">Close</button>
        `
      });
      document.getElementById("modal-case-book")?.addEventListener("click", closeModal);
      document.getElementById("modal-case-close")?.addEventListener("click", closeModal);
    });
  });
})();
