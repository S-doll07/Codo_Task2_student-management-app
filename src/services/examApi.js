
const API_URL = "http://localhost:5000/api/exam-marks";

// Get all exam marks
export const getExamMarks = async () => {
  const response = await fetch(API_URL);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Unable to fetch exam marks");
  }

  return result.data || [];
};

// Get exam marks for one student
export const getStudentExamMarks = async (studentId) => {
  const response = await fetch(`${API_URL}/student/${studentId}`);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Unable to fetch student exam marks");
  }

  return result.data || [];
};

// Add exam marks
export const addExamMark = async (examData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(examData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Unable to add exam marks");
  }

  return result;
};

// Update exam marks
export const updateExamMark = async (id, examData) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(examData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Unable to update exam marks");
  }

  return result;
};

// Delete exam marks
export const deleteExamMark = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Unable to delete exam marks");
  }

  return result;
};
