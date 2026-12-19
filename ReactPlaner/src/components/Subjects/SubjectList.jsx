import { useEffect, useState } from "react";
import SubjectService from "../../services/SubjectService";

export default function SubjectList() {
    const [subjects, setSubjects] = useState([]);
    
    useEffect(() => { SubjectService.getAll().then(setSubjects).catch(console.error);}, []);

    return(
        <section>
            <h1>Przedmioty</h1>
            <ul>{subjects.map((s) => (
                <li key={s.id}>
                    <span style={{
                        display: "inline-block", width: "12px", height: "12px",
                        backgroundColor: s.color, marginRight: "8px", borderRadius: "3px",
                    }}/>
                    {s.name} | {s.description}
                </li>
            ))}
            </ul>
        </section>
    );
}