// STARTER DATA — replace with real partner data in the admin dashboard (Phase 2).
// Tuition figures are INDICATIVE ranges only, not verified offers. Confirm with
// each university before quoting a student. Deadlines are indicative — check the
// official scholarship page before applying.

export type Destination = {
  slug: string;
  country: string;
  region: string;
  summary: string;
  tuitionRange: string;
  livingCost: string;
  visa: string;
  intakes: string;
  highlights: string[];
};

export const destinations: Destination[] = [
  {
    slug: "united-kingdom",
    country: "United Kingdom",
    region: "Europe",
    summary:
      "World-ranked universities, 1-year master's degrees and a 2-year Graduate visa route after graduation.",
    tuitionRange: "£11,000 – £25,000 / year (indicative)",
    livingCost: "£12,000 – £15,000 / year (indicative)",
    visa: "Student visa — CAS from your university, proof of funds, English test (IELTS/equivalent).",
    intakes: "September (main), January",
    highlights: ["1-year master's", "Graduate Route visa", "Chevening & Commonwealth scholarships"],
  },
  {
    slug: "canada",
    country: "Canada",
    region: "North America",
    summary:
      "Affordable, high-quality education with post-graduation work permits and clear routes to permanent residence.",
    tuitionRange: "CAD 15,000 – CAD 35,000 / year (indicative)",
    livingCost: "CAD 12,000 – CAD 15,000 / year (indicative)",
    visa: "Study permit — letter of acceptance, proof of funds, biometrics, medicals where required.",
    intakes: "September (main), January, May",
    highlights: ["Post-Graduation Work Permit", "PR pathways", "Safe, welcoming cities"],
  },
  {
    slug: "united-states",
    country: "United States",
    region: "North America",
    summary:
      "The world's largest choice of universities, generous scholarships and strong research and internship links.",
    tuitionRange: "$20,000 – $55,000 / year (indicative)",
    livingCost: "$12,000 – $18,000 / year (indicative)",
    visa: "F-1 student visa — I-20 from your university, SEVIS fee, embassy interview.",
    intakes: "August (main), January",
    highlights: ["4,000+ universities", "OPT work after graduation", "Merit scholarships"],
  },
  {
    slug: "australia",
    country: "Australia",
    region: "Oceania",
    summary:
      "Top universities, strong graduate employment and post-study work visas of 2–4 years.",
    tuitionRange: "AUD 22,000 – AUD 45,000 / year (indicative)",
    livingCost: "AUD 21,000 – AUD 25,000 / year (indicative)",
    visa: "Student visa (subclass 500) — CoE, Genuine Student requirement, health cover (OSHC).",
    intakes: "February (main), July",
    highlights: ["Post-study work visa", "Australia Awards scholarships", "Part-time work rights"],
  },
  {
    slug: "germany",
    country: "Germany",
    region: "Europe",
    summary:
      "Many public universities charge little or no tuition, with strong engineering, IT and science programs.",
    tuitionRange: "€0 – €3,000 / semester at public universities (indicative)",
    livingCost: "€11,000 – €13,000 / year (indicative)",
    visa: "Student visa — admission letter, blocked account, health insurance.",
    intakes: "October (main), April",
    highlights: ["Low/no tuition at public universities", "DAAD scholarships", "18-month job-seeker visa"],
  },
  {
    slug: "ireland",
    country: "Ireland",
    region: "Europe",
    summary:
      "English-speaking EU country, home to global tech and pharma employers, with a 2-year stay-back option.",
    tuitionRange: "€10,000 – €25,000 / year (indicative)",
    livingCost: "€12,000 – €15,000 / year (indicative)",
    visa: "Student visa — letter of acceptance, proof of funds, medical insurance.",
    intakes: "September (main), January",
    highlights: ["2-year stay-back visa", "EU tech hub", "English-speaking"],
  },
  {
    slug: "netherlands",
    country: "Netherlands",
    region: "Europe",
    summary:
      "Over 2,000 English-taught programs, innovative teaching and a 1-year orientation-year visa after graduation.",
    tuitionRange: "€8,000 – €20,000 / year (indicative)",
    livingCost: "€11,000 – €14,000 / year (indicative)",
    visa: "MVV + residence permit, usually arranged through your university.",
    intakes: "September (main), February",
    highlights: ["English-taught degrees", "Orientation year visa", "High quality of life"],
  },
  {
    slug: "turkiye",
    country: "Türkiye",
    region: "Europe / Asia",
    summary:
      "Affordable tuition, generous government scholarships and a bridge between Europe and Asia.",
    tuitionRange: "$3,000 – $12,000 / year (indicative)",
    livingCost: "$5,000 – $8,000 / year (indicative)",
    visa: "Student visa — acceptance letter, proof of funds, health insurance.",
    intakes: "September (main), February",
    highlights: ["Türkiye Burslari scholarships", "Low living costs", "Rich culture"],
  },
];

export type University = {
  slug: string;
  name: string;
  country: string;
  city: string;
  ranking: string;
  tuition: string;
  popularCourses: string[];
};

export const universities: University[] = [
  { slug: "university-of-manchester", name: "University of Manchester", country: "United Kingdom", city: "Manchester", ranking: "Top 35 worldwide (indicative)", tuition: "£20,000 – £28,000 / year (indicative)", popularCourses: ["Business", "Engineering", "Computer Science"] },
  { slug: "university-of-leeds", name: "University of Leeds", country: "United Kingdom", city: "Leeds", ranking: "Top 100 worldwide (indicative)", tuition: "£18,000 – £26,000 / year (indicative)", popularCourses: ["Business", "Law", "Medicine"] },
  { slug: "university-of-toronto", name: "University of Toronto", country: "Canada", city: "Toronto", ranking: "Top 25 worldwide (indicative)", tuition: "CAD 45,000 – CAD 60,000 / year (indicative)", popularCourses: ["Computer Science", "Engineering", "Business"] },
  { slug: "university-of-british-columbia", name: "University of British Columbia", country: "Canada", city: "Vancouver", ranking: "Top 40 worldwide (indicative)", tuition: "CAD 40,000 – CAD 55,000 / year (indicative)", popularCourses: ["Science", "Business", "Engineering"] },
  { slug: "university-of-manitoba", name: "University of Manitoba", country: "Canada", city: "Winnipeg", ranking: "Top 300 worldwide (indicative)", tuition: "CAD 18,000 – CAD 25,000 / year (indicative)", popularCourses: ["Nursing", "Engineering", "Agriculture"] },
  { slug: "arizona-state-university", name: "Arizona State University", country: "United States", city: "Phoenix, AZ", ranking: "Top 200 worldwide (indicative)", tuition: "$32,000 – $38,000 / year (indicative)", popularCourses: ["Business", "Engineering", "Computer Science"] },
  { slug: "university-of-melbourne", name: "University of Melbourne", country: "Australia", city: "Melbourne", ranking: "Top 15 worldwide (indicative)", tuition: "AUD 40,000 – AUD 50,000 / year (indicative)", popularCourses: ["Medicine", "Law", "Business"] },
  { slug: "deakin-university", name: "Deakin University", country: "Australia", city: "Geelong / Melbourne", ranking: "Top 250 worldwide (indicative)", tuition: "AUD 30,000 – AUD 40,000 / year (indicative)", popularCourses: ["Nursing", "IT", "Business"] },
  { slug: "technical-university-of-munich", name: "Technical University of Munich", country: "Germany", city: "Munich", ranking: "Top 30 worldwide (indicative)", tuition: "Low/no tuition at public universities (indicative)", popularCourses: ["Engineering", "Computer Science", "Natural Sciences"] },
  { slug: "trinity-college-dublin", name: "Trinity College Dublin", country: "Ireland", city: "Dublin", ranking: "Top 100 worldwide (indicative)", tuition: "€20,000 – €28,000 / year (indicative)", popularCourses: ["Medicine", "Business", "Law"] },
  { slug: "university-of-amsterdam", name: "University of Amsterdam", country: "Netherlands", city: "Amsterdam", ranking: "Top 60 worldwide (indicative)", tuition: "€10,000 – €18,000 / year (indicative)", popularCourses: ["Business", "Social Sciences", "Data Science"] },
  { slug: "istanbul-university", name: "Istanbul University", country: "Türkiye", city: "Istanbul", ranking: "Top 500 worldwide (indicative)", tuition: "$3,000 – $8,000 / year (indicative)", popularCourses: ["Medicine", "Engineering", "Business"] },
];

export type Course = {
  slug: string;
  title: string;
  level: string;
  field: string;
  duration: string;
  entry: string;
};

export const courses: Course[] = [
  { slug: "bsc-computer-science", title: "BSc Computer Science", level: "Bachelor", field: "IT & Computer Science", duration: "3–4 years", entry: "High school certificate with strong maths; IELTS 6.0+ (or equivalent)." },
  { slug: "msc-data-science", title: "MSc Data Science & AI", level: "Master", field: "IT & Computer Science", duration: "1–2 years", entry: "Bachelor's in a related field; IELTS 6.5+ (or equivalent)." },
  { slug: "bba-business-administration", title: "BBA Business Administration", level: "Bachelor", field: "Business", duration: "3–4 years", entry: "High school certificate; IELTS 6.0+ (or equivalent)." },
  { slug: "mba", title: "MBA — Master of Business Administration", level: "Master", field: "Business", duration: "1–2 years", entry: "Bachelor's degree; work experience preferred; IELTS 6.5+." },
  { slug: "bsc-nursing", title: "BSc Nursing", level: "Bachelor", field: "Health & Medicine", duration: "3–4 years", entry: "High school certificate with biology/chemistry; IELTS 6.5–7.0." },
  { slug: "mbbs-medicine", title: "MBBS / Medicine", level: "Bachelor", field: "Health & Medicine", duration: "5–6 years", entry: "Strong science grades; entrance exam/interview; IELTS 7.0+." },
  { slug: "beng-civil-engineering", title: "BEng Civil Engineering", level: "Bachelor", field: "Engineering", duration: "3–4 years", entry: "High school certificate with maths/physics; IELTS 6.0+." },
  { slug: "msc-mechanical-engineering", title: "MSc Mechanical Engineering", level: "Master", field: "Engineering", duration: "1–2 years", entry: "Bachelor's in engineering; IELTS 6.5+." },
  { slug: "llb-law", title: "LLB Law", level: "Bachelor", field: "Law", duration: "3 years", entry: "High school certificate; IELTS 6.5+." },
  { slug: "foundation-year", title: "International Foundation Year", level: "Foundation", field: "Pathway", duration: "9–12 months", entry: "High school certificate; IELTS 5.0–5.5. Progresses to year 1 of a degree." },
  { slug: "msc-public-health", title: "MSc Public Health", level: "Master", field: "Health & Medicine", duration: "1–2 years", entry: "Bachelor's in a health-related field; IELTS 6.5+." },
  { slug: "phd-research", title: "PhD by Research", level: "PhD", field: "Research", duration: "3–4 years", entry: "Master's degree + research proposal; supervisor agreement; IELTS 6.5–7.0." },
];

export type Scholarship = {
  slug: string;
  title: string;
  provider: string;
  amount: string;
  level: string;
  deadline: string;
  eligibility: string;
};

export const scholarships: Scholarship[] = [
  { slug: "chevening", title: "Chevening Scholarship", provider: "UK Government", amount: "Full tuition + living costs + flights", level: "Master", deadline: "Usually November (check official site)", eligibility: "Bachelor's degree, 2+ years work experience, return home after study." },
  { slug: "commonwealth", title: "Commonwealth Scholarship", provider: "Commonwealth Scholarship Commission", amount: "Full tuition + stipend + flights", level: "Master / PhD", deadline: "Usually October–December (check official site)", eligibility: "Citizen of a Commonwealth country, strong academics, development impact." },
  { slug: "daad", title: "DAAD Scholarship", provider: "German Academic Exchange Service", amount: "Monthly stipend + travel + insurance", level: "Master / PhD", deadline: "Varies by program (check official site)", eligibility: "Bachelor's degree, 2 years work experience for most programs." },
  { slug: "australia-awards", title: "Australia Awards Scholarship", provider: "Australian Government", amount: "Full tuition + living allowance + flights", level: "Bachelor / Master", deadline: "Usually April (check official site)", eligibility: "Citizen of a partner country, strong academics, commitment to return home." },
  { slug: "turkiye-burslari", title: "Türkiye Burslari Scholarship", provider: "Government of Türkiye", amount: "Full tuition + stipend + accommodation + flights", level: "Bachelor / Master / PhD", deadline: "Usually February (check official site)", eligibility: "Strong academics; age limits apply by level." },
  { slug: "mext-japan", title: "MEXT Scholarship", provider: "Government of Japan", amount: "Full tuition + monthly stipend + flights", level: "Bachelor / Master / PhD", deadline: "Usually May–June (check official site)", eligibility: "Strong academics; apply via Japanese embassy." },
  { slug: "university-merit", title: "University Merit Scholarships", provider: "Partner universities", amount: "£2,000 – £10,000 tuition discount (indicative)", level: "Bachelor / Master", deadline: "With your application — no separate deadline", eligibility: "Strong grades; automatic consideration at many universities." },
  { slug: "mastercard-foundation", title: "Mastercard Foundation Scholars Program", provider: "Mastercard Foundation", amount: "Full tuition + living costs", level: "Bachelor / Master", deadline: "Varies by partner university", eligibility: "Academically talented students from Africa with financial need." },
];

export type Service = {
  slug: string;
  title: string;
  description: string;
  points: string[];
};

export const services: Service[] = [
  { slug: "career-counselling", title: "Career & Course Counselling", description: "One-to-one guidance to match your grades, interests and budget to the right country, university and course.", points: ["Free initial consultation", "Course & career matching", "Budget planning"] },
  { slug: "university-applications", title: "University Applications", description: "We prepare and submit strong applications, track deadlines and follow up with universities on your behalf.", points: ["Application preparation", "Deadline tracking", "Offer management"] },
  { slug: "scholarship-guidance", title: "Scholarship Guidance", description: "We find scholarships you qualify for and help you write applications that stand out.", points: ["Scholarship search", "Essay & document review", "Interview preparation"] },
  { slug: "visa-support", title: "Visa Application Support", description: "Step-by-step help with your student visa — documents, finances, interview preparation and submission.", points: ["Document checklist", "Financial guidance", "Mock interviews"] },
  { slug: "test-preparation", title: "English Test Preparation", description: "Guidance and preparation for IELTS, TOEFL, Duolingo and other English tests universities require.", points: ["Test selection advice", "Study resources", "Practice tests"] },
  { slug: "pre-departure", title: "Pre-Departure & Arrival Support", description: "Accommodation, flights, insurance, packing and what to expect — plus help settling in when you arrive.", points: ["Accommodation guidance", "Travel & insurance", "Arrival checklist"] },
  { slug: "document-support", title: "Document & Translation Support", description: "Help gathering, certifying and translating academic documents, transcripts and references.", points: ["Document checklist", "Certification guidance", "Translation support"] },
  { slug: "consultation-booking", title: "Online Consultation Booking", description: "Book a consultation online or in person at our Juba or Kampala office, at a time that suits you.", points: ["Online or in-person", "Juba & Kampala offices", "WhatsApp booking"] },
];

export type Story = {
  slug: string;
  name: string;
  destination: string;
  university: string;
  course: string;
  quote: string;
};

export const stories: Story[] = [
  { slug: "amina-uk", name: "Amina A.", destination: "United Kingdom", university: "University of Leeds", course: "MSc Public Health", quote: "G-GAC helped me from my first consultation to my visa. I got a scholarship and I am now studying in the UK — something I once thought was impossible." },
  { slug: "daniel-canada", name: "Daniel O.", destination: "Canada", university: "University of Manitoba", course: "BSc Nursing", quote: "They explained every step clearly and followed up with the university for me. My visa was approved and I started my nursing degree in Winnipeg." },
  { slug: "grace-germany", name: "Grace K.", destination: "Germany", university: "Technical University of Munich", course: "MSc Mechanical Engineering", quote: "I did not know Germany had low tuition. G-GAC found the right program, helped with my blocked account and my visa, and now I study in Munich." },
  { slug: "joseph-australia", name: "Joseph M.", destination: "Australia", university: "Deakin University", course: "BSc Computer Science", quote: "From IELTS preparation to pre-departure, the team was with me at every step. I am now in my second year in Australia." },
  { slug: "sarah-turkiye", name: "Sarah N.", destination: "Türkiye", university: "Istanbul University", course: "MBBS Medicine", quote: "G-GAC helped me apply for the Türkiye Burslari scholarship. I won a full scholarship and I am studying medicine in Istanbul." },
  { slug: "emmanuel-ireland", name: "Emmanuel T.", destination: "Ireland", university: "Trinity College Dublin", course: "BBA Business Administration", quote: "The counselling was honest about costs and options. I chose Ireland and I am building my future there." },
];
