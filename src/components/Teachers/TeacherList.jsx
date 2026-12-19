import { useEffect, useState } from "react";
import TeacherService from "../../services/TeacherService";

export default function TeacherList() {
    const [teachers, setTeachers] = useState([]);
    
    useEffect(() => { TeacherService.getAll().then(setTeachers).catch(console.error);}, []);

    return(
        <section>
            <h1>Nauczyciele</h1>
            <ul>{teachers.map((t) => (<li key={t.id}>{t.firstName} {t.lastName} | E-mail: {t.email}</li>
            ))}</ul>
        </section>
    );
}