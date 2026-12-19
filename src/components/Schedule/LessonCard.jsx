export default function LessonCard({lesson}) {
    return(
        <div style={{border: "1px solid #ccc", padding: "0.5rem",
            margin: "0.5rem"}}>
                <strong>{lesson.day}</strong> {lesson.startTime}-{lesson.endTime} | Sala {lesson.room}
                <div>Nauczyciel: {lesson.teacherId} | Przedmiot: {lesson.subjectId}</div>
        </div>
    );
}