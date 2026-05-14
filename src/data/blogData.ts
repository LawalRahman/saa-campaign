export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  image: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Transforming Oyo's Agricultural Sector: The Road Ahead",
    excerpt: "Discover our comprehensive plan to modernize farming and boost food security across the 33 local governments of Oyo State.",
    content: `
      <p>Agriculture has always been the backbone of Oyo State's economy. However, to compete in the 21st century, we must move beyond traditional methods and embrace innovation. Our vision for agriculture is built on three pillars: Mechanization, Market Access, and Youth Inclusion.</p>
      
      <h3>1. Modernization through Mechanization</h3>
      <p>We will establish agricultural equipment centers across the three senatorial districts. These centers will provide smallholder farmers with access to tractors, irrigation systems, and modern processing tools at subsidized rates.</p>
      
      <h3>2. Expanding Market Access</h3>
      <p>The brown roofs of Ibadan are a testament to our history, but the fertile lands of Oke-Ogun are our future. We will build farm-to-market roads to ensure that no harvest goes to waste due to poor transportation.</p>
      
      <h3>3. Empowering the Next Generation of Farmers</h3>
      <p>By integrating technology into farming, we make agriculture attractive to the youth. Our 'Agro-Tech Hub' initiative will provide training and seed funding for young agricultural entrepreneurs.</p>
      
      <p>Together, we can turn Oyo State into the food basket of West Africa.</p>
    `,
    date: "May 12, 2026",
    author: "Senator Sharafadeen Alli",
    category: "Policy",
    image: "/assets/agriculture.png",
    readTime: "5 min read"
  },
  {
    id: "2",
    title: "Security: A Safe Oyo is a Prosperous Oyo",
    excerpt: "Why strengthening local security architecture is our top priority for the 2027 administration.",
    content: `
      <p>Security is the foundation upon which all progress is built. Without a safe environment, businesses cannot thrive, children cannot learn effectively, and communities cannot grow.</p>
      
      <h3>A Collaborative Approach</h3>
      <p>Our security strategy involves deep collaboration between traditional rulers, local vigilante groups, and national security agencies. We believe that community-led intelligence is the most effective way to prevent crime.</p>
      
      <h3>Technology in Policing</h3>
      <p>We will invest in modern surveillance technology and a centralized emergency response system. Our goal is to reduce response times for security emergencies to under 10 minutes in urban areas.</p>
      
      <p>Leadership requires the courage to make tough decisions to protect the people. We are ready.</p>
    `,
    date: "May 10, 2026",
    author: "Campaign Media Team",
    category: "Security",
    image: "/assets/vision.png",
    readTime: "4 min read"
  },
  {
    id: "3",
    title: "Youth and the Digital Economy: Oyo's New Frontier",
    excerpt: "Leveraging Ibadan's emerging tech ecosystem to create 50,000 jobs by 2030.",
    content: `
      <p>The world is changing, and Oyo State must change with it. Our youth are our greatest asset, and the digital economy is their greatest opportunity.</p>
      
      <h3>Ibadan Tech Hubs</h3>
      <p>We will partner with private tech firms to establish innovation hubs across the state. These hubs will provide high-speed internet, mentorship, and co-working spaces for developers, designers, and digital creators.</p>
      
      <h3>Digital Literacy for All</h3>
      <p>Our 'Code Oyo' initiative will introduce basic programming and digital skills into the curriculum of all secondary schools in the state.</p>
      
      <p>We are not just preparing for the future; we are building it.</p>
    `,
    date: "May 08, 2026",
    author: "Senator Sharafadeen Alli",
    category: "Economy",
    image: "/assets/outreach.png",
    readTime: "6 min read"
  }
];
