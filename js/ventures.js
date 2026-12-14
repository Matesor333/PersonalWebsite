// Add a venture = add one object. Strings are real copy; {tbd:'...'} renders a visible placeholder to fill in.
window.VENTURES = [
    {
        name: 'Elev8 — Augmented Fitness CRM',
        role: 'Developer',
        status: 'In development',
        biz: {
            problem: 'Trainers run their business across scattered tools: scheduling in one place, progress notes in another, messages and payments somewhere else.',
            users: 'Personal trainers and online coaches. Shaped together with coaches in Aberdeen and Bratislava. It started from an idea in my own coaching circle.',
            decisions: [
                'Start as a lean responsive web app, then a fast PC app, then iOS and Android.',
                'Record an exercise-demo library once, so trainers share pro videos instead of filming their own.',
                'Host and test on my own server first: an internal alpha before any beta.'
            ],
            outcome: ['Shared privately with coaches, who are testing it now']
        },
        build: {
            stack: ['React', 'Firebase', 'Python', 'MySQL', 'REST API', 'AWS', 'Stripe'],
            contribution: 'Coding the platform and the server it runs on: scheduling, progress tracking, workout plans, messaging and payments.'
        },
        media: {video: 'PhotoGallery/UpdatedGUI.mp4', alt: 'Screen recording of the Elev8 coaching CRM'},
        links: [['Full case study', 'project-details.html'], ['elev8coaching.tech', 'http://elev8coaching.tech/']]
    },
    {
        name: 'Ikarians HealthTech',
        role: 'Led the technical team',
        status: 'Prototype delivered',
        biz: {
            problem: 'Doctors need patient data they can read and act on quickly, to make better and faster decisions.',
            users: 'Doctors, through a portal prototype built for a HealthTech startup.',
            decisions: ['Led the team on the technical track while the startup shaped the product.'],
            outcome: ['Prototype delivered and later redesigned; the startup is still testing it and looking for funding']
        },
        build: {
            stack: [],
            contribution: 'Led a team building the technical side of the doctor-portal prototype.'
        },
        media: {img: 'PhotoGallery/Ikarian.gif', alt: 'Doctor portal prototype for Ikarians HealthTech'},
        links: []
    }
];

// Ordered lowest level first. `build` = what I learned/did, `biz` = why it matters when owning a product.
window.STACK_LAYERS = [
    {name: 'Machine code & theory', build: 'Turing machines, RAM machines and automata at FIIT.'},
    {name: 'Hardware & logic', build: 'Sequential logic circuits in Logisim (FIIT); microcontrollers and Arduino (RGU).'},
    {name: 'C & memory', build: 'My own linked list and array list in C, RAM simulations, memory managed by hand (FIIT).'},
    {name: 'Operating systems', build: 'Processes, virtualization, memory allocation, OS scripting, Bash and Docker (RGU).'},
    {name: 'Concurrency', build: 'Multithreaded Java at FIIT and RGU: parallel execution and synchronization.'},
    {name: 'Security', build: 'Web and Mobile Security (penetration testing and hardening); Information Risk and Security Management (RGU).'},
    {name: 'Data', build: 'Microsoft SQL, normalisation and query optimisation (RGU); MySQL, Supabase and Firebase in my projects.'},
    {name: 'Web & APIs', build: 'Node.js, REST APIs and MongoDB (RGU); React.'},
    {name: 'Cloud & infrastructure', build: 'AWS, and my own server hosting the Elev8 alpha.'},
    {name: 'AI & machine learning', build: 'Machine Learning and AI for Problem Solving (RGU); Natural Language Processing and Computer Vision in my final year; my own CNN for breast cancer detection.'},
    {name: 'Product & business', build: 'Pirates Studies (product-market fit), Creative Design (user-centred), Interdisciplinary Team Project, and my own ventures.'}
];

window.SIDE_PROJECTS = [
    {
        name: 'Breast Cancer Detection CNN',
        desc: 'A custom CNN that detects breast cancer in lymph node tissue samples. It reaches 92% accuracy, and the Grad-CAM heatmaps show which cells drive each prediction. The baseline was trained on 20K images; I am now retraining it with 180K more.',
        stack: ['Python', 'CNN', 'Deep learning', 'Grad-CAM', 'Computer vision'],
        zoom: {
            label: 'View Grad-CAM output',
            title: 'What is Grad-CAM?',
            text: 'Grad-CAM shows where a neural network looks when it makes a decision. It follows the prediction back to the last convolutional layer and paints a heatmap over the input: red marks the regions that pushed the model towards "tumour", blue the ones that barely mattered. It lets me check that the CNN reacts to real cells and not to staining or background. Below: the same tissue patches through my custom CNN and a fine-tuned ResNet50.',
            src: 'PhotoGallery/gradcam.png',
            alt: 'Grad-CAM heatmaps on lymph node tissue patches, comparing my custom CNN with a fine-tuned ResNet50'
        }
    },
    {
        name: 'Sequential Logic Circuit',
        desc: 'Knowing how a machine decides, from gates up, is what lets me tell a hard request from an easy one.',
        stack: ['Logisim', 'Digital logic']
    },
    {
        name: 'Whisper for Slovak Medical Speech',
        desc: 'Fine-tuning Whisper small on Slovak and medical terminology, so speech-to-text can fit on a small single-board computer. I gather publicly available medical lectures, transcribe them with Whisper large-v3, fix the mistakes in the output and train the small model on the result.',
        stack: ['Python', 'Whisper large-v3', 'Whisper small', 'Fine-tuning', 'Speech-to-text', 'SBC']
    },
    {
        name: 'Self-Hosted Home Server',
        desc: 'A server built from an old laptop. It runs Fedora Server with Docker Compose, manages and streams my media library with Jellyfin, and is reachable from anywhere through Cloudflare Tunnel, Tailscale and Caddy.',
        stack: ['ASUS K513E', 'Raspberry Pi 5', 'Fedora Server', 'Docker Engine', 'Docker Compose', 'Jellyfin', 'Cloudflare Tunnel', 'Tailscale', 'Caddy']
    }
];