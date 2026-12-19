import ApiService from "./ApiService";

const TeacherService = {
    getAll: () => ApiService.get("/teachers"),
    getById: (id) => ApiService.get(`/teachers/${id}`),
    create: (teacher) => ApiService.post("/teachers", teacher),
    update: (id, teacher) => ApiService.put(`/teachers/${id}`, teacher),
    remove: (id) => ApiService.delete(`/teachers/${id}`),
};

export default TeacherService;