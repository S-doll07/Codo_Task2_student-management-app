
const API_URL = "http://localhost:5000/api/students";

// Get all students
export const getStudents = async () => {
    const response = await fetch(API_URL);
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Unable to fetch students");
    }

    return result.data.map((student) => ({
    ...student,
    studentId: student.student_code,
    year: student.academic_year,
    createdAt: student.created_at
}));
};

// Add a student
export const addStudent = async (student) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Unable to register student");
    }

    return result;
};

// Update a student
export const updateStudent = async (id, student) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Unable to update student");
    }

    return result;
};

// Delete a student
export const deleteStudent = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Unable to delete student");
    }

    return result;
};