export interface User {
    id: string;
    name: string;
    email: string;
    password: string; // Plain text for mock demo only
    role: 'candidate' | 'admin';
    title?: string;
    bio?: string;
}

export interface Job {
    id: string;
    title: string;
    company: string;
    location: string;
    type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
    salary: string;
    description: string;
    category: string;
    postedDate: string;
    requirements: string[];
}

export const MOCK_USERS: User[] = [
    {
        id: 'u1',
        name: 'John Doe',
        email: 'user@example.com',
        password: 'password123',
        role: 'candidate',
        title: 'Frontend Developer',
        bio: 'Passionate about React and UI/UX design.'
    },
    {
        id: 'a1',
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'admin'
    }
];

export const MOCK_JOBS: Job[] = [
    {
        id: 'j1',
        title: 'Senior Frontend Engineer',
        company: 'TechCorp',
        location: 'Remote',
        type: 'Full-time',
        salary: '$120k - $150k',
        category: 'IT',
        postedDate: '2023-10-25',
        description: 'We are looking for an experienced Frontend Developer to join our team...',
        requirements: ['5+ years React', 'TypeScript expert', 'Tailwind CSS']
    },
    {
        id: 'j2',
        title: 'UI/UX Designer',
        company: 'CreativeDocs',
        location: 'New York, NY',
        type: 'Full-time',
        salary: '$90k - $110k',
        category: 'Design',
        postedDate: '2023-10-24',
        description: 'Design beautiful interfaces for our SaaS product...',
        requirements: ['Figma mastery', 'User research', 'Prototyping']
    },
    {
        id: 'j3',
        title: 'Marketing Intern',
        company: 'GrowthHacks',
        location: 'Austin, TX',
        type: 'Internship',
        salary: '$20/hr',
        category: 'Marketing',
        postedDate: '2023-10-26',
        description: 'Join our marketing team and learn from the best...',
        requirements: ['Social Media', 'Content writing', 'Can-do attitude']
    },
    {
        id: 'j4',
        title: 'Backend Developer',
        company: 'ServerSide',
        location: 'San Francisco, CA',
        type: 'Full-time',
        salary: '$140k - $180k',
        category: 'IT',
        postedDate: '2023-10-20',
        description: 'Build robust APIs and microservices...',
        requirements: ['Node.js', 'PostgreSQL', 'AWS']
    }
];
