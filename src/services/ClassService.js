import ApiService from "./ApiService";

const ClassService = {
    getAll: () => ApiService.get("/classes"),
    getById: (id) => ApiService.get(`/classes/${id}`),
    create: (schoolClass) => ApiService.post("/classes", schoolClass),
    update: (id, schoolClass) => ApiService.put(`/classes/${id}`, schoolClass),
    remove: (id) => ApiService.delete(`/classes/${id}`),
};

export default ClassService;