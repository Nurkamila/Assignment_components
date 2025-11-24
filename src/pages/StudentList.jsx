import StudentCard from './StudentCard';

function StudentList({ students }) {
    return (
        <div>
            <h2>Student List</h2>
            <div>
                {students.map(student => (
                    <StudentCard
                        key={student.id}
                        name={student.name}
                        group={student.group}
                        track={student.track}
                    />
                ))}
            </div>
        </div>
    );
}

export default StudentList;