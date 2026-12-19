import ApiService from "./ApiService";

const SubjectService = {
    getAll: () => ApiService.get("/subjects"),
    getById: (id) => ApiService.get(`/subjects/${id}`),
    create: (subject) => ApiService.post("/subjects", subject),
    update: (id, subject) => ApiService.put(`/subjects/${id}`, subject),
    remove: (id) => ApiService.delete(`/subjects/${id}`),
};

export default SubjectService;