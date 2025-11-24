import './App.css'
import Hello from './pages/Hello';
import CourseInfo from './pages/CourseInfo';
import StudentCard from './pages/StudentCard';
import PrimaryButton from './pages/PrimaryButton';
import Card from './pages/Card';
import Layout from './layout/Layout';
import StudentList from './pages/StudentList';
import CourseDetails from './pages/CourseDetails';
import LivePreview from './pages/LivePreview';
import TodoApp from './todo/TodoApp';
import StudentFilter from './pages/StudentFilter';

const students = [
    { id: 1, name: "Nurkamila", group: "SE-101", track: "Front-end" },
    { id: 2, name: "Aidar", group: "SE-102", track: "Back-end" },
    { id: 3, name: "Elima", group: "SE-103", track: "DevOps" },
    { id: 4, name: "Aigerim", group: "SE-101", track: "Front-end" },
    { id: 5, name: "Emir", group: "SE-102", track: "Back-end" },
    { id: 6, name: "Asylbek", group: "SE-103", track: "DevOps" },
    { id: 7, name: "Ailin", group: "SE-101", track: "Mobile" },
];

function App() {
    return (
        <Layout>
            <Hello />
            <CourseInfo />

            <h2>Student Filter Component</h2>
            <StudentFilter students={students} />

            <h2>Todo List Application</h2>
            <TodoApp />

            <h2>Toggle Details Component</h2>
            <CourseDetails />

            <h2>Controlled Input Preview</h2>
            <LivePreview />

            <h2>Individual Student Cards</h2>
            <StudentCard name="Elima" group="SE-101" track="Front-end" />
            <StudentCard name="Aigerim" group="SE-102" track="Back-end" />
            <StudentCard name="Nurkamila" group="SE-103" track="DevOps" />

            <h2>Buttons with Props</h2>
            <PrimaryButton label="Login" />
            <PrimaryButton label="Register" type="secondary" />
            <PrimaryButton label="Submit" type="success" />

            <h2>Card Component with Children</h2>
            <Card>
                <h3>Important Notice</h3>
                <p>Classes are online this Friday.</p>
            </Card>

            <h2>Student List from Array</h2>
            <StudentList students={students} />
        </Layout>
    );
}

export default App;