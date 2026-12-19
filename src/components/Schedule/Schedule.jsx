import { useEffect, useState } from "react";
import LessonService from "../../services/LessonService";
import LessonCard from "./LessonCard";

export default function Schedule() {
    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        LessonService.getAll().then(setLessons).catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    if(loading)
        return <p>Wczytywanie...</p>;

    return(
        <section>
            <h1>Plan zajęć</h1>
            {lessons.length === 0 && <p>Brak lekcji.</p>}
            {lessons.map((l) => (
                <LessonCard key={l.id} lesson={l}/>
            ))}
        </section>
    );
}