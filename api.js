// API Configuration
const API_BASE_URL = 'http://localhost:5097';

const api = {
    // Helper function to make requests
    async makeRequest(endpoint, method = 'GET', data = null) {
        try {
            const options = {
                method,
                headers: {
                    'Content-Type': 'application/json'
                }
            };

            if (data) {
                options.body = JSON.stringify(data);
            }

            const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
            const result = await response.json();

            if (!response.ok) {
                return { success: false, error: result.message || 'Request failed' };
            }

            return { success: true, data: result };
        } catch (error) {
            console.error('API Error:', error);
            return { success: false, error: error.message };
        }
    },

    // ===== AUTH API =====

    // Register
    async register(fullName, email, password) {
        return this.makeRequest('/api/Auth/register', 'POST', {
            fullName,
            email,
            password
        });
    },

    // Login
    async login(email, password) {
        return this.makeRequest('/api/Auth/login', 'POST', {
            email,
            password
        });
    },

    // ===== COURSES API =====

    // Get all courses
    async getAllCourses() {
        return this.makeRequest('/api/Courses', 'GET');
    },

    // Get single course
    async getCourse(courseId) {
        return this.makeRequest(`/api/Courses/${courseId}`, 'GET');
    },

    // Create course (Admin)
    async createCourse(title, description) {
        return this.makeRequest('/api/Courses', 'POST', {
            title,
            description
        });
    },

    // Update course (Admin)
    async updateCourse(courseId, title, description) {
        return this.makeRequest(`/api/Courses/${courseId}`, 'PUT', {
            title,
            description
        });
    },

    // Delete course (Admin)
    async deleteCourse(courseId) {
        return this.makeRequest(`/api/Courses/${courseId}`, 'DELETE');
    },

    // ===== LESSONS API =====

    // Add lesson to course
    async addLesson(courseId, title, content, videoUrl = '') {
        return this.makeRequest('/api/Lessons', 'POST', {
            courseId,
            title,
            content,
            videoUrl,
            orderNumber: 1
        });
    },

    // Update lesson
    async updateLesson(lessonId, title, content, videoUrl) {
        return this.makeRequest(`/api/Lessons/${lessonId}`, 'PUT', {
            title,
            content,
            videoUrl
        });
    },

    // Delete lesson
    async deleteLesson(lessonId) {
        return this.makeRequest(`/api/Lessons/${lessonId}`, 'DELETE');
    },

    // ===== ENROLLMENT API =====

    // Enroll in course
    async enrollInCourse(userId, courseId) {
        return this.makeRequest('/api/Enrollments', 'POST', {
            userId,
            courseId
        });
    },

    // Get user enrollments
    async getUserEnrollments(userId) {
        return this.makeRequest(`/api/Enrollments/user/${userId}`, 'GET');
    },

    // ===== PROGRESS API =====

    // Mark lesson as complete
    async markLessonComplete(userId, lessonId) {
        return this.makeRequest('/api/Progress', 'POST', {
            userId,
            lessonId
        });
    },

    // Get course progress
    async getCourseProgress(userId, courseId) {
        return this.makeRequest(`/api/Progress/course/${courseId}/user/${userId}`, 'GET');
    },

    // ===== CERTIFICATES API =====

    // Generate certificate
    async generateCertificate(userId, courseId) {
        return this.makeRequest('/api/Certificates', 'POST', {
            userId,
            courseId
        });
    },

    // Get user certificates
    async getUserCertificates(userId) {
        return this.makeRequest(`/api/Certificates/user/${userId}`, 'GET');
    },

    // ===== PROJECTS API =====

    // Submit project
    async submitProject(userId, courseId, projectName, projectDescription, projectLink, gitHubLink, driveLink) {
        return this.makeRequest('/api/Projects/submit', 'POST', {
            userId,
            courseId,
            projectName,
            projectDescription,
            projectLink,
            gitHubLink,
            driveLink
        });
    },

    // Get user projects
    async getUserProjects(userId) {
        return this.makeRequest(`/api/Projects/user/${userId}`, 'GET');
    },

    // Get course projects for user
    async getCourseProjects(courseId, userId) {
        return this.makeRequest(`/api/Projects/course/${courseId}/user/${userId}`, 'GET');
    },

    // Get all projects (Admin)
    async getAllProjects() {
        return this.makeRequest('/api/Projects/all', 'GET');
    },

    // Get pending projects (Admin)
    async getPendingProjects() {
        return this.makeRequest('/api/Projects/pending', 'GET');
    },

    // Approve project (Admin)
    async approveProject(projectId, comments) {
        return this.makeRequest(`/api/Projects/${projectId}/approve`, 'PUT', { comments });
    },

    // Reject project (Admin)
    async rejectProject(projectId, comments) {
        return this.makeRequest(`/api/Projects/${projectId}/reject`, 'PUT', { comments });
    },

    // Delete project
    async deleteProject(projectId) {
        return this.makeRequest(`/api/Projects/${projectId}`, 'DELETE');
    }
};