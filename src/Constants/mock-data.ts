import {Subject} from "@/types";

export const MOCK_SUBJECTS: Subject[] = [
    {
        id: 1,
        code: "CS101",
        name: "Introduction to Computer Science",
        department: "Computer Science",
        description: "Fundamental concepts of programming, algorithms, and data structures.",
        createdAt: new Date().toISOString(),
    },
    {
        id: 2,
        code: "MATH201",
        name: "Linear Algebra",
        department: "Mathematics",
        description: "Study of vectors, matrices, systems of linear equations, and vector spaces.",
        createdAt: new Date().toISOString(),
    },
    {
        id: 3,
        code: "PHYS301",
        name: "Quantum Mechanics",
        department: "Physics",
        description: "Introduction to the mathematical formalism and physical interpretation of quantum mechanics.",
        createdAt: new Date().toISOString(),
    },
];