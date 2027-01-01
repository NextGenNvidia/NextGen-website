"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TeamMemberCard from "../components/TeamMemberCard";
import { motion, useReducedMotion } from "framer-motion";
import { useState, useEffect, useMemo } from "react";
import { ChevronUp, Github, Linkedin, Twitter, ArrowUpRight, Search, X } from "lucide-react";
import { useScrollContext } from "../components/SmoothScrollProvider";

const coreTeam = [
    { name: "Shreya Jain", role: "President", bio: "Leading the vision and strategy for NextGen.", socials: { linkedin: "https://www.linkedin.com/in/shreya-jain-25564a334/", github: "https://github.com/Shreya7078" } },
    { name: "Samarth Shukla", role: "Vice President", bio: "Ensuring operational excellence and team cohesion.", socials: { linkedin: "https://www.linkedin.com/in/samarth-shukla-35b87a31b/", github: "https://github.com/Samx178" } },
    { name: "Vinayank Rastogi", role: "Technical Head", bio: "Expert in AI/ML architectures and research.", socials: { linkedin: "https://www.linkedin.com/in/vinayakrastogi3010", github: "https://github.com/VinVorteX" } },
    { name: "Prateek Rai", role: "Technical Head", bio: "Overseeing technical projects and innovation.", socials: { linkedin: "https://www.linkedin.com/in/prateek-rai-969136342/", github: "https://github.com/Prat260104" } },
    { name: "Ronak Goel", role: "Technical Head", bio: "Driving technical excellence and innovation.", socials: { linkedin: "https://www.linkedin.com/in/ronak-goel", github: "https://github.com/Ronak-Goel-2005" } },
    { name: "Ujjawal Tyagi", role: "PR Head", bio: "Managing public relations and outreach.", socials: { linkedin: "https://www.linkedin.com/in/ujjawal-tyagi-1399912a5/", github: "https://github.com/UjjawalTyagi22" } },
    { name: "Srashti Gupta", role: "Event Head", bio: "Organizing hackathons and tech talks.", socials: { linkedin: "https://www.linkedin.com/in/srashti-gupta-114b36325", github: "https://github.com/Srashticodes" } },
    { name: "Vidisha Goel", role: "Event Head", bio: "Coordinating logistics and attendee experience.", socials: { linkedin: "https://www.linkedin.com/in/vidisha-goel-b57a1a328/", github: "https://github.com/Vidisha21Goel" } },
    { name: "Preeti Singh", role: "Graphics Head", bio: "Creating visually stunning designs and graphics.", socials: { linkedin: "https://www.linkedin.com/in/preeti-singh-9b8554328", github: "https://github.com/preeti2428" } },
    { name: "Divyansh Verma", role: "Treasurer", bio: "Managing finances and sponsorships.", socials: { linkedin: "https://www.linkedin.com/in/divyansh-verma-045602274", github: "https://github.com/procoder-divyanshv" } },
];

const aimlTeam = [
    { name: "Vaishnavi Mishra", role: "AIML Member", bio: "3rd Year", socials: { linkedin: "https://www.linkedin.com/in/vsnvi11/", github: "https://github.com/the11dev" } },
    { name: "Chirag Tejasvi", role: "AIML Lead", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/chirag-tejasvi-939581376/", github: "https://github.com/pathfinder1one" } },
    { name: "Ankit Kumar Singh", role: "AIML Lead", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/ankit3890", github: "https://github.com/Alexx3890" } },
    { name: "Ritik Chaudhary", role: "AIML Member", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/ritik-chaudhary-2kk7/", github: "https://github.com/Ritik-AIML" } },
    { name: "Aman Chaudhary", role: "AIML Member", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/aman-chaudhary-076216382/", github: "https://github.com/AmanAsh-207" } },
    { name: "Khushi Tripathi", role: "AIML Member", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/khushi-tripathi-b6117636a/", github: "https://github.com/KhushiTripathi762" } },
    { name: "Akansh Dwivedi", role: "AIML Member", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/akansh-dwivedi-b79501355/", github: "https://github.com/Akanshdwi" } },
    { name: "Rohit Seth", role: "AIML Member", bio: "1st Year", socials: { github: "https://github.com/R0HIT1111" } },
    { name: "Annanya Vashist", role: "AIML Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/annanya-vashist-a24721421", github: "https://github.com/Annanya-V" } },
    { name: "Gracy Ray", role: "AIML Member", bio: "1st Year", socials: { linkedin: "https://linkedin.com/in/gracy-ray-9b0ab2313", github: "https://github.com/gracyray" } },
    { name: "Anvay Gupta", role: "AIML Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/anvaygupta100", github: "https://github.com/Anvay-io" } },
    { name: "Anurag Maurya", role: "AIML Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/ar-anurag/", github: "https://github.com/anurag-workspace/" } },
    { name: "Prisha Soam", role: "AIML Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/prisha-soam-453818402", github: "https://github.com/prisha-soam27" } },
    { name: "Krish Rai", role: "AIML Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/krish-rai-a6848a412", github: "https://github.com/KRISHH-RAI" } },
    { name: "Divanshu Goel", role: "AIML Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/divanshu-goel-9a876a444/", github: "https://github.com/goeldev41" } },
    { name: "Parv", role: "AIML Member", bio: "1st Year" },
    { name: "Shivansh Dutt Tyagi", role: "AIML Member", bio: "1st Year" },
    { name: "Bharat Pandey", role: "AIML Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/bharatpandey-ind", github: "https://github.com/bharatpandey-in" } },
];

const dsaCpTeam = [
    { name: "Sarthak Sharma", role: "DSA/CP Member", bio: "3rd Year", socials: { linkedin: "https://www.linkedin.com/in/sarthaksharmakiet", github: "https://github.com/Sarthak752008" } },
    { name: "Sparsh Singhal", role: "DSA/CP Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/singhalsparsh/", github: "https://github.com/singhalsparsh/" } },
    { name: "Akshit Vats", role: "DSA/CP Member", bio: "3rd Year", socials: { linkedin: "https://www.linkedin.com/in/akshitvats026", github: "https://github.com/Akshitvats026" } },
    { name: "Kartikey Kumar", role: "DSA/CP Member", bio: "3rd Year", socials: { linkedin: "https://www.linkedin.com/in/er-kk/", github: "https://github.com/kartikey-kk" } },
    { name: "Divyansh Maheshwari", role: "DSA/CP Member", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/divyansh-maheshwari-6493b2381/", github: "https://github.com/divyanshmaheshwari617-cell" } },
    { name: "Ayush Pathak", role: "DSA/CP Member", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/ayush-pathak-0988b3381/", github: "https://github.com/ayushpathak-957" } },
    { name: "Atul Kushwaha", role: "DSA/CP Member", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/atul-kushwaha-9b0290381/", github: "https://github.com/atulkushwaha0112-py" } },
    { name: "Anushka", role: "DSA/CP Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/anushka-sirohi07/", github: "https://github.com/Anushka-tech01" } },
    { name: "Shivangi Singh Rajput", role: "DSA/CP Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/shivangi-singh-rajput-a0b554378", github: "https://github.com/shivangisrajput-ctrl" } },
    { name: "Anubhav Singh", role: "DSA/CP Member", bio: "1st Year", socials: { linkedin: "https://linkedin.com/in/anubhav-singh-869a55414", github: "https://github.com/Fates-D-End" } },
    { name: "Krishna Mohit Bansal", role: "DSA/CP Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/krishna-mohit-bansal-7743493a4", github: "https://github.com/bansalkrishnamb-cpu" } },
    { name: "Arpit Sharma", role: "DSA/CP Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/arpit-sharma-3b2b59459", github: "https://github.com/sharmaarpit253" } },
    { name: "Tanisha Jain", role: "DSA/CP Member", bio: "1st Year" },
    { name: "Navya Tiwari", role: "DSA/CP Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/navya-tiwari-465085384", github: "https://github.com/navyatiwari162008-jpg" } },
    { name: "Sanvi Singh", role: "DSA/CP Member", bio: "1st Year", socials: { github: "https://github.com/codewsanvi" } },
];

const developmentTeam = [
    { name: "Himadri Sharma", role: "Dev Member", bio: "4th Year", socials: { linkedin: "https://www.linkedin.com/in/himadri-sharma-5569912a5", github: "https://github.com/himadritech21" } },
    { name: "Rishu Soni Podder", role: "Development Lead", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/rishu-soni-207694325/", github: "https://github.com/Rishu-Soni" } },
    { name: "Dakshita Singh", role: "Dev Member", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/dakshita-singh-b2421b383/", github: "https://github.com/dakshita-singh-codes" } },
    { name: "Niyati Jain", role: "Dev Member", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/niyati-jain-792808385/", github: "https://github.com/niy-ati" } },
    { name: "Sandhya Singh", role: "Dev Member", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/sandhya-singh-3019832a4/", github: "https://github.com/sandhyas6515" } },
    { name: "Aalishba Khan", role: "Dev Member", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/aalishba-khan-45758a27a/", github: "https://github.com/aalishba-7" } },
    { name: "Ashwani Kumar Jaiswal", role: "Dev Member", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/ashwanikumarj94/", github: "https://github.com/heyy-ashwani" } },
    { name: "Khyati Vaish", role: "Dev Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/khyati-vaish-805aaa423", github: "https://github.com/Khyativaish" } },
    { name: "Ravi Kumar", role: "Dev Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/ravi-kumar-in", github: "https://github.com/iamravikumar-hq" } },
    { name: "Deeksha Mudgal", role: "Dev Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/deeksha-mudgal-93a979376", github: "https://github.com/deeksha-mudgal" } },
    { name: "Aditi Gangwar", role: "Dev Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/aditi-gangwar29/", github: "https://github.com/AditiGigabyte" } },
    { name: "Manan", role: "Dev Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/mananrewri/", github: "https://github.com/Manan-Rewri" } },
    { name: "Prachi Singh", role: "Dev Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/prachi-singh-926338423", github: "https://github.com/singhprachi28581-boop" } },
];

const openSourceTeam = [
    { name: "Anushka Gupta", role: "Open Source Lead", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/anushka-gupta-616515329/", github: "https://github.com/anushkagupta200615-jpg" } },
    { name: "Shubhangi Srivastava", role: "Open Source Member", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/shubhangi-srivastava-436861380", github: "https://github.com/shubhangi-1010" } },
    { name: "Chirag Gupta", role: "Open Source Member", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/chirag-gupta-aa3497379/", github: "https://github.com/chirag-gupta-07" } },
    { name: "Aditi Agarwal", role: "Open Source Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/aditi-agarwal-67842a423", github: "https://github.com/aditi-agarwal-sketch" } },
    { name: "Akansha Jain", role: "Open Source Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/akansha-jain-40b621438", github: "https://github.com/AkanshaJain08" } },
    { name: "Palak", role: "Open Source Member", bio: "1st Year", socials: { github: "https://github.com/Palak260406" } },
    { name: "Muskan Mishra", role: "Open Source Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/muskan-mishra-2026mm/", github: "https://github.com/mishramuskan00" } },
];

const editingTeam = [
    { name: "Raj Ojha", role: "Editing Member", bio: "3rd Year", socials: { linkedin: "https://www.linkedin.com/in/raj-ojha-14a991327/", github: "https://github.com/raj-ojha" } },
    { name: "Akshit Kumar", role: "Editing Lead", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/akshit-kumar-138087377", github: "https://github.com/gyrox-tech" } },
    { name: "Devang Mishra", role: "Editing Member", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/devang-mishra-04a8a4381", github: "https://github.com/devang738" } },
];

const photoVideoTeam = [
    { name: "Arjun Deo Singh", role: "Media Member", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/arjun-deo-singh-66ba65381/", github: "https://github.com/intruder1516y" } },
];

const graphicsSubTeam = [
    { name: "Tooba Ashfaque", role: "Graphics Lead", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/tooba-ashfaque/", github: "https://github.com/too-baa" } },
    { name: "Shaurya Mani Tripathi", role: "Graphics Member", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/shaurya-mani-tripathi", github: "https://github.com/by-shauryaaa" } },
    { name: "Saumya Gupta", role: "Graphics Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/saumya-gupta-1a554436a", github: "https://github.com/Saumya-1-web" } },
    { name: "Purnika Tiwari", role: "Graphics Member", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/purnika-tiwari-0a74813b6", github: "https://github.com/purnikatiwari5-sudo" } },
];

const contentWritingTeam = [
    { name: "Garima Singh", role: "Content Lead", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/garima-singh-715929382/", github: "https://github.com/garimasingh4448-code" } },
];

const eventTeam = [
    { name: "Ravi Kishan", role: "Event Team", bio: "3rd Year", socials: { linkedin: "https://www.linkedin.com/in/ravi-kishan-a880a5328", github: "https://github.com/RAVI-KISHAN-ui" } },
    { name: "Suryank Batham", role: "Event Team", bio: "3rd Year", socials: { linkedin: "https://www.linkedin.com/in/suryank-batham-814544328/", github: "https://github.com/SuryankB" } },
    { name: "Sushant Sharma", role: "Event Team", bio: "3rd Year", socials: { linkedin: "https://www.linkedin.com/in/sushantsharma29/", github: "https://github.com/KRISURA" } },
    { name: "Ankit Singh Tomar", role: "Events and Management Lead", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/-ankitomar/", github: "https://github.com/TomHacker69" } },
    { name: "Kishan Singh", role: "Events and Management Lead", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/kishansingh7x/", github: "https://github.com/kishansingh7x" } },
    { name: "Vaishali Singh", role: "Event Team", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/vaishali-singh-3470b5382/", github: "https://github.com/vaishalisingh102005-coder" } },
    { name: "Khushi Bhakuni", role: "Event Team", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/khushi-1-bhakuni", github: "https://github.com/khushi1bhakuni" } },
    { name: "Saurabh Kumar Gupta", role: "Event Team", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/saurabh-kumar-381b82381/", github: "https://github.com/Saurabh0770" } },
    { name: "Aadrika Gupta", role: "Event Team", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/aadrika-gupta-9247b3381/", github: "https://github.com/AadrikaGupta234" } },
    { name: "Sujal Gupta", role: "Event Team", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/sujal-gupta-48b054378/", github: "https://github.com/sujalgupta113" } },
    { name: "Kartikeya Sahrawat", role: "Event Team", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/kartikeya-sahrawat-4ab780368/", github: "https://github.com/kartikeya-sahrawat" } },
    { name: "Aryan Singh", role: "Event Team", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/aryan-singh-91ba69381/", github: "https://github.com/ARYANSINGH926" } },
    { name: "Suhani Arora", role: "Event Team", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/suhani-arora-89835643b/", github: "https://github.com/suhaniarora4" } },
    { name: "Anokhi", role: "Event Team", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/anokhi-a40aba424", github: "https://github.com/Anokhiversee" } },
    { name: "Ronit Goel", role: "Event Team", bio: "1st Year", socials: { linkedin: "https://www.linkedin.com/in/ronit-goel-3722a0379/" } },
    { name: "Atharv", role: "Event Team", bio: "1st Year" },
    { name: "Navya Garg", role: "Event Team", bio: "1st Year" },
    { name: "Ayush Raj", role: "Event Team", bio: "1st Year" },
];

const prTeam = [
    { name: "Rudrika Singhal", role: "Member", bio: "3rd Year", socials: { linkedin: "https://www.linkedin.com/in/rudrika-singhal-74a705328/" } },
    { name: "Arpit Abhinav Chauhan", role: "PR Lead", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/arpit2527", github: "https://github.com/apt2527" } },
    { name: "Lucky Diwakar", role: "Member", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/lucky-diwakar-8b7713381/", github: "https://github.com/Lucky947-git" } },
];

const treasurerTeam = [
    { name: "Isha Tyagi", role: "Treasurer Team", bio: "3rd Year", socials: { linkedin: "https://www.linkedin.com/in/isha-tyagi-989829328/", github: "https://github.com/Ishatyagi06" } },
    { name: "Swayam Srivastava", role: "Treasurer Team", bio: "3rd Year", socials: { linkedin: "https://www.linkedin.com/in/swayam-srivastava-8244a0328", github: "https://github.com/Swayam17032005" } },
    { name: "Rishi Patwa", role: "Treasurer Team", bio: "3rd Year", socials: { linkedin: "https://www.linkedin.com/in/rishi-patwa-437b0b328/" } },
    { name: "Deepak Joshi", role: "Treasurer Team", bio: "3rd Year", socials: { linkedin: "https://www.linkedin.com/in/deepak-joshi-23a42a327/", github: "https://github.com/Deepak-Joshii" } },
    { name: "Anjali Jaiswal", role: "Treasurer Team", bio: "2nd Year", socials: { linkedin: "https://www.linkedin.com/in/anjali-jojo", github: "https://github.com/Anjalijais7" } },
];

interface TeamMember {
    name: string;
    role: string;
    bio: string;
    image?: string;
    socials?: {
        github?: string;
        linkedin?: string;
        twitter?: string;
    };
}

interface Subdomain {
    id: string;
    title: string;
    members: TeamMember[];
}

interface DomainConfig {
    id: string;
    title: string;
    color: string;
    borderColor: string;
    members?: TeamMember[];
    subdomains?: Subdomain[];
}

const domains: DomainConfig[] = [
    {
        id: "technical",
        title: "Technical Domain",
        color: "from-blue-500/20 to-cyan-500/20",
        borderColor: "group-hover:border-cyan-500/50",
        subdomains: [
            { id: "dsa-cp", title: "DSA / CP", members: dsaCpTeam },
            { id: "aiml", title: "AIML", members: aimlTeam },
            { id: "development", title: "Development", members: developmentTeam },
            { id: "opensource", title: "Open Source", members: openSourceTeam },
        ],
    },
    {
        id: "creatives",
        title: "Creatives",
        color: "from-green-500/20 to-emerald-500/20",
        borderColor: "group-hover:border-[#4DBC1B]/50",
        subdomains: [
            { id: "editing", title: "Editing", members: editingTeam },
            { id: "photo-video", title: "Photography & Videography", members: photoVideoTeam },
            { id: "graphics", title: "Graphics", members: graphicsSubTeam },
            { id: "content-writing", title: "Content Writing", members: contentWritingTeam },
        ],
    },
    {
        id: "event",
        title: "Event Management",
        members: eventTeam,
        color: "from-purple-500/20 to-pink-500/20",
        borderColor: "group-hover:border-purple-500/50",
    },
    {
        id: "pr",
        title: "Public Relations",
        members: prTeam,
        color: "from-orange-500/20 to-red-500/20",
        borderColor: "group-hover:border-orange-500/50",
    },
    {
        id: "treasurer",
        title: "Treasury & Finance",
        members: treasurerTeam,
        color: "from-yellow-500/20 to-amber-500/20",
        borderColor: "group-hover:border-yellow-500/50",
    },
];

interface DirectoryEntry extends TeamMember {
    domainId: string;
    domainTitle: string;
    subdomainId?: string;
    subdomainTitle?: string;
}

const INITIAL_DIRECTORY_LIMIT = 24;

// 6. MAIN PAGE COMPONENT
export default function TeamPage() {
    const { scrollTo } = useScrollContext();
    const [showTop, setShowTop] = useState(false);
    const [activeDomain, setActiveDomain] = useState<string>("all");
    const [activeSubdomain, setActiveSubdomain] = useState<string>("all");
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [showAllRows, setShowAllRows] = useState<boolean>(false);
    const shouldReduceMotion = useReducedMotion() ?? false;

    useEffect(() => {
        const onScroll = () => setShowTop(window.scrollY > 300);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Flatten all domain members once with domain & subdomain metadata
    const allDomainEntries = useMemo<DirectoryEntry[]>(() => {
        const entries: DirectoryEntry[] = [];
        for (const domain of domains) {
            if (domain.subdomains) {
                for (const sub of domain.subdomains) {
                    for (const m of sub.members) {
                        entries.push({
                            ...m,
                            domainId: domain.id,
                            domainTitle: domain.title,
                            subdomainId: sub.id,
                            subdomainTitle: sub.title,
                        });
                    }
                }
            } else if (domain.members) {
                for (const m of domain.members) {
                    entries.push({
                        ...m,
                        domainId: domain.id,
                        domainTitle: domain.title,
                    });
                }
            }
        }
        return entries;
    }, []);

    // Accurate unique roster count (no double-counting)
    const uniqueRosterCount = useMemo(() => {
        const names = new Set<string>();
        for (const m of coreTeam) names.add(m.name.trim().toLowerCase());
        for (const m of allDomainEntries) names.add(m.name.trim().toLowerCase());
        return names.size;
    }, [allDomainEntries]);

    const currentDomainConfig = domains.find((d) => d.id === activeDomain);

    // Filter domain -> subdomain -> search BEFORE slicing
    const filteredEntries = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return allDomainEntries.filter((entry) => {
            if (activeDomain !== "all" && entry.domainId !== activeDomain) return false;
            if (
                activeDomain !== "all" &&
                activeSubdomain !== "all" &&
                entry.subdomainId !== activeSubdomain
            ) {
                return false;
            }
            if (q) {
                const haystack = [entry.name, entry.role, entry.bio, entry.subdomainTitle, entry.domainTitle]
                    .filter(Boolean)
                    .join(" ")
                    .toLowerCase();
                if (!haystack.includes(q)) return false;
            }
            return true;
        });
    }, [allDomainEntries, activeDomain, activeSubdomain, searchQuery]);

    const isSearching = searchQuery.trim().length > 0;
    const hasMoreRows = !isSearching && filteredEntries.length > INITIAL_DIRECTORY_LIMIT;
    const visibleEntries =
        hasMoreRows && !showAllRows
            ? filteredEntries.slice(0, INITIAL_DIRECTORY_LIMIT)
            : filteredEntries;

    const handleDomainChange = (domainId: string) => {
        setActiveDomain(domainId);
        setActiveSubdomain("all");
        setShowAllRows(false);
    };

    const handleSubdomainChange = (subId: string) => {
        setActiveSubdomain(subId);
        setShowAllRows(false);
    };

    return (
        <main className="min-h-screen bg-[#09090b] text-[#f4f4f5] relative">
            <Navbar />

            {/* Subtle architectural grid background (no stray viewport-edge dots) */}
            <div
                className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                    backgroundSize: "64px 64px",
                }}
            />

            {/* Hero Section */}
            <section className="relative z-10 pt-32 md:pt-36 pb-12 md:pb-16 px-4 text-center">
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="max-w-4xl mx-auto"
                >
                    <h1 className="text-4xl md:text-7xl font-black tracking-[-0.04em] leading-[1.05] mb-4">
                        Meet the <span className="text-[#4DBC1B]">Team</span>
                    </h1>
                    <p className="text-[#a1a1aa] text-sm sm:text-base max-w-xl mx-auto leading-relaxed mb-6">
                        The students building, benchmarking, and running NextGen&apos;s compute infrastructure.
                    </p>
                    <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-1.5 rounded-[2px] border border-white/[0.08] bg-[#111312] text-[11px] font-mono text-[#a1a1aa] uppercase tracking-widest tabular-nums">
                        <span className="text-[#f4f4f5]">ROSTER // {uniqueRosterCount} MEMBERS</span>
                        <span className="text-white/20">·</span>
                        <span>{coreTeam.length} CORE</span>
                        <span className="text-white/20">·</span>
                        <span>{domains.length} DOMAINS</span>
                    </div>
                </motion.div>
            </section>

            {/* Core Team Architectural Grid (Top 2 leads span 2 cols each, flush with 4x2 grid below) */}
            <section className="relative z-10 px-4 md:px-10 pb-16 max-w-7xl mx-auto">
                <div className="flex items-center gap-4 mb-6">
                    <span className="text-xs font-mono font-bold text-[#f4f4f5] tracking-widest uppercase">
                        CORE TEAM <span className="text-[#a1a1aa] tabular-nums">({coreTeam.length})</span>
                    </span>
                    <div className="h-px flex-1 bg-white/[0.08]" />
                </div>

                <div className="relative rounded-[2px] border-t border-l border-white/[0.08]">
                    {/* Intersection '+' ticks scoped to desktop 4-column intersections */}
                    <span aria-hidden="true" className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-mono text-white/25 select-none pointer-events-none z-20">+</span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                        {coreTeam.map((member, index) => (
                            <TeamMemberCard
                                key={member.name}
                                {...member}
                                variant={index < 2 ? "lead" : "core"}
                                indexLabel={`CORE // ${String(index + 1).padStart(2, "0")}`}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Scannable Domain Directory */}
            <section className="relative z-10 px-4 md:px-10 pb-24 max-w-7xl mx-auto">
                <div className="flex items-center gap-4 mb-6">
                    <span className="text-xs font-mono font-bold text-[#f4f4f5] tracking-widest uppercase">
                        DIRECTORY <span className="text-[#a1a1aa] tabular-nums">({allDomainEntries.length})</span>
                    </span>
                    <div className="h-px flex-1 bg-white/[0.08]" />
                </div>

                {/* Single-bar Tabs + Inline Search */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                    {/* Domain Tabs */}
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 max-w-full">
                        <button
                            type="button"
                            onClick={() => handleDomainChange("all")}
                            className={`px-3 py-1.5 rounded-[4px] text-xs font-mono font-semibold whitespace-nowrap transition-colors shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B] ${
                                activeDomain === "all"
                                    ? "bg-[#4DBC1B] text-[#09090b]"
                                    : "bg-[#111312] text-[#a1a1aa] border border-white/[0.08] hover:text-[#f4f4f5] hover:bg-[#181b19]"
                            }`}
                        >
                            ALL ({allDomainEntries.length})
                        </button>
                        {domains.map((domain) => {
                            const count = domain.subdomains
                                ? domain.subdomains.reduce((acc, s) => acc + s.members.length, 0)
                                : domain.members?.length || 0;
                            const isActive = activeDomain === domain.id;

                            return (
                                <button
                                    key={domain.id}
                                    type="button"
                                    onClick={() => handleDomainChange(domain.id)}
                                    className={`px-3 py-1.5 rounded-[4px] text-xs font-mono font-semibold whitespace-nowrap transition-colors shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B] ${
                                        isActive
                                            ? "bg-[#4DBC1B] text-[#09090b]"
                                            : "bg-[#111312] text-[#a1a1aa] border border-white/[0.08] hover:text-[#f4f4f5] hover:bg-[#181b19]"
                                    }`}
                                >
                                    {domain.title} ({count})
                                </button>
                            );
                        })}
                    </div>

                    {/* Inline Search */}
                    <div className="relative w-full lg:w-72 shrink-0">
                        <Search className="w-3.5 h-3.5 text-[#a1a1aa] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="/ Search member or role..."
                            aria-label="Search team directory"
                            className="w-full pl-8 pr-8 py-1.5 rounded-[4px] bg-[#111312] border border-white/[0.08] text-xs font-mono text-[#f4f4f5] placeholder-[#a1a1aa]/70 focus:outline-none focus:border-[#4DBC1B] transition-colors"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery("")}
                                aria-label="Clear search"
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#a1a1aa] hover:text-[#f4f4f5]"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Secondary Subdomain Filter Row (only when active domain has subdomains) */}
                {currentDomainConfig?.subdomains && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-3 pb-3 border-b border-white/[0.06]">
                        <button
                            type="button"
                            onClick={() => handleSubdomainChange("all")}
                            className={`px-2.5 py-1 rounded-[4px] text-[11px] font-mono font-semibold transition-colors tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B] ${
                                activeSubdomain === "all"
                                    ? "bg-[#181b19] text-[#4DBC1B] border border-[#4DBC1B]/50"
                                    : "text-[#a1a1aa] border border-white/[0.06] hover:text-[#f4f4f5] hover:border-white/[0.14]"
                            }`}
                        >
                            All Sub-domains
                        </button>
                        {currentDomainConfig.subdomains.map((sub) => (
                            <button
                                key={sub.id}
                                type="button"
                                onClick={() => handleSubdomainChange(sub.id)}
                                className={`px-2.5 py-1 rounded-[4px] text-[11px] font-mono font-semibold transition-colors tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B] ${
                                    activeSubdomain === sub.id
                                        ? "bg-[#181b19] text-[#4DBC1B] border border-[#4DBC1B]/50"
                                        : "text-[#a1a1aa] border border-white/[0.06] hover:text-[#f4f4f5] hover:border-white/[0.14]"
                                }`}
                            >
                                {sub.title} ({sub.members.length})
                            </button>
                        ))}
                    </div>
                )}

                {/* 2-Column Hairline Roster Rows */}
                {visibleEntries.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-10 mt-2">
                        {visibleEntries.map((member, idx) => {
                            const metaText = [member.role, member.bio].filter(Boolean).join(" · ");

                            return (
                                <div
                                    key={`${member.domainId}-${member.subdomainId ?? "root"}-${member.name}-${idx}`}
                                    className="group relative flex items-center justify-between gap-3 py-3 pl-3 pr-2 border-b border-white/[0.06] hover:bg-[#111312] transition-colors duration-150"
                                >
                                    {/* Tactile 2px left accent bar on hover */}
                                    <span
                                        aria-hidden="true"
                                        className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#4DBC1B] opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                                    />

                                    <div className="flex items-baseline gap-3 min-w-0">
                                        <span className="text-[11px] font-mono text-[#a1a1aa]/70 tabular-nums shrink-0 w-6">
                                            {String(idx + 1).padStart(2, "0")}
                                        </span>
                                        <div className="min-w-0">
                                            <span className="block text-sm font-semibold text-[#f4f4f5] truncate">
                                                {member.name}
                                            </span>
                                            {metaText && (
                                                <span className="block text-[11px] font-mono text-[#a1a1aa] truncate">
                                                    {metaText}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Right-aligned Social Links */}
                                    <div className="flex items-center gap-3 shrink-0">
                                        {member.socials?.github && (
                                            <a
                                                href={member.socials.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`${member.name} GitHub`}
                                                className="inline-flex items-center gap-0.5 text-[#a1a1aa] hover:text-[#f4f4f5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B] rounded"
                                            >
                                                <Github className="w-3.5 h-3.5" />
                                                <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                            </a>
                                        )}
                                        {member.socials?.linkedin && (
                                            <a
                                                href={member.socials.linkedin}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`${member.name} LinkedIn`}
                                                className="inline-flex items-center gap-0.5 text-[#a1a1aa] hover:text-[#f4f4f5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B] rounded"
                                            >
                                                <Linkedin className="w-3.5 h-3.5" />
                                                <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                            </a>
                                        )}
                                        {member.socials?.twitter && (
                                            <a
                                                href={member.socials.twitter}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`${member.name} Twitter`}
                                                className="inline-flex items-center gap-0.5 text-[#a1a1aa] hover:text-[#f4f4f5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B] rounded"
                                            >
                                                <Twitter className="w-3.5 h-3.5" />
                                                <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="py-12 text-center border-b border-white/[0.06]">
                        <p className="text-sm font-mono text-[#a1a1aa]">
                            No members match &ldquo;{searchQuery}&rdquo;.
                        </p>
                    </div>
                )}

                {hasMoreRows && (
                    <div className="pt-6 flex justify-center">
                        <button
                            type="button"
                            onClick={() => setShowAllRows(!showAllRows)}
                            className="px-4 py-2 rounded-[4px] border border-white/[0.12] bg-[#111312] hover:bg-[#181b19] hover:border-white/[0.2] text-xs font-mono font-semibold text-[#f4f4f5] active:scale-[0.98] transition-all tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B]"
                        >
                            {showAllRows
                                ? "Show fewer"
                                : `Show remaining ${filteredEntries.length - INITIAL_DIRECTORY_LIMIT} members`}
                        </button>
                    </div>
                )}
            </section>

            <Footer />

            {/* Scroll-to-top button */}
            {showTop && (
                <button
                    type="button"
                    onClick={() => scrollTo(0, { duration: 1.4 })}
                    className="fixed bottom-8 right-6 z-50 p-3 rounded-full bg-[#111312] border border-white/[0.16] text-[#f4f4f5] hover:bg-[#181b19] hover:border-white/30 active:scale-[0.95] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B]"
                    aria-label="Scroll to top"
                >
                    <ChevronUp className="w-5 h-5" />
                </button>
            )}
        </main>
    );
}