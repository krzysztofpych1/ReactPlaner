import ApiService from "./ApiService";

const LessonService = {
    getAll: () => ApiService.get("/lessons"),
    getById: (id) => ApiService.get(`/lessons/${id}`),
    create: (subject) => ApiService.post("/lessons", lesson),
    update: (id, subject) => ApiService.put(`/lessons/${id}`, lesson),
    remove: (id) => ApiService.delete(`/lessons/${id}`),
};

export default LessonService;