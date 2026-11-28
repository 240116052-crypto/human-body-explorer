/*
Student Names and IDs:
Kyrgyzbay Zarina — 240116052
Batyrkhanuly Bekzhan — 240116071
Baysalbayev Nurtolgan — 240116057

Course: PED 379 — Web Programming
Section: 05
Assignment: Midterm 2 Project
Project: Human Body Explorer
*/

// =============================
// 1. HUMAN ORGANS
// =============================

export const organs = {

    brain: {
        name: "Brain",
        subtitle: "The body's control center",
        description: "Your brain processes your senses, stores memories, controls movement, and helps you think, feel, and learn.",
        fact: "It uses about 20% of your body's energy.",
        color: "#9D86F7",
        tint: "#F0ECFF"
    },

    heart: {
        name: "Heart",
        subtitle: "A powerful living pump",
        description: "This muscular organ pumps oxygen-rich blood through a network of vessels to every part of your body.",
        fact: "It beats around 100,000 times every day.",
        color: "#F16D96",
        tint: "#FFE7EF"
    },

    lungs: {
        name: "Lungs",
        subtitle: "Your breathing partners",
        description: "Your lungs bring oxygen into the blood and remove carbon dioxide each time you breathe in and out.",
        fact: "Your lungs contain millions of tiny air sacs called alveoli.",
        color: "#50A9E9",
        tint: "#E4F5FF"
    },

    stomach: {
        name: "Stomach",
        subtitle: "Food's mixing chamber",
        description: "The stomach churns food and combines it with digestive juices before it travels into the small intestine.",
        fact: "Its stretchy walls allow it to expand when you eat.",
        color: "#EAAF2B",
        tint: "#FFF4C9"
    },

    liver: {
        name: "Liver",
        subtitle: "The body's clever chemist",
        description: "Your liver processes nutrients, stores energy, makes bile, and performs hundreds of jobs that keep you healthy.",
        fact: "It is the largest solid internal organ in your body.",
        color: "#F39467",
        tint: "#FFEADD"
    },

    kidneys: {
        name: "Kidneys",
        subtitle: "Two amazing filters",
        description: "The kidneys clean waste and extra water from your blood, balancing fluids and making urine.",
        fact: "Your kidneys filter blood continuously throughout the day.",
        color: "#43B98D",
        tint: "#DCF8EE"
    }

};


// =============================
// 2. BODY SYSTEMS
// =============================

export const systems = [

    {
        name: "Nervous System",
        icon: "brain",
        color: "#B8A1FF",
        tint: "#F0ECFF",

        copy: "Sends rapid messages between your brain and every part of your body.",

        organs: "Brain, spinal cord, and nerves",

        detail: "The nervous system is your body's communication network. It senses changes, interprets information, and coordinates responses in fractions of a second."
    },

    {
        name: "Circulatory System",
        icon: "heart",
        color: "#FF8FB1",
        tint: "#FFE7EF",

        copy: "Delivers oxygen and nutrients through a vast network of blood vessels.",

        organs: "Heart, blood, arteries, veins, and capillaries",

        detail: "The circulatory system moves blood continuously, delivering oxygen and nutrients while carrying away carbon dioxide and other waste."
    },

    {
        name: "Respiratory System",
        icon: "lungs",
        color: "#68BFF2",
        tint: "#E7F6FF",

        copy: "Brings life-giving oxygen in and sends carbon dioxide out.",

        organs: "Lungs, trachea, bronchi, and diaphragm",

        detail: "The respiratory system works with the circulatory system to exchange gases in millions of tiny air sacs called alveoli."
    },

    {
        name: "Digestive System",
        icon: "stomach",
        color: "#F1C24B",
        tint: "#FFF4C9",

        copy: "Turns the food you eat into energy and building materials.",

        organs: "Mouth, stomach, intestines, liver, and pancreas",

        detail: "The digestive system breaks food into nutrients small enough to be absorbed and used by your body."
    },

    {
        name: "Skeletal System",
        icon: "bones",
        color: "#7DCBB9",
        tint: "#E5F8F3",

        copy: "Supports your body, protects organs, and works with muscles to move.",

        organs: "206 bones, joints, cartilage, and ligaments",

        detail: "Your skeleton is a strong, living framework. Bones constantly rebuild themselves and bone marrow produces new blood cells."
    },

    {
        name: "Muscular System",
        icon: "muscle",
        color: "#F2A278",
        tint: "#FFF0E7",

        copy: "Powers every movement, from blinking to running and breathing.",

        organs: "Skeletal, smooth, and cardiac muscles",

        detail: "Muscles contract and relax to move your body, maintain posture, circulate blood, and help control internal organs."
    }

];
