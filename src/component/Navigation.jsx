import { Link } from "react-router";
export default function Navigation() {
  return (
    <nav className="app-nav">
      {/* Desktop/Mobile Navigation Menu*/}
      <ul>
        <li>
          <Link
            to="dashboard"
            className="nav-link active"
            data-view="dashboard"
          >
            Dashboard
          </Link>
        </li>
        <li>
          <a href="#alphabet" className="nav-link" data-view="alphabet">
            Alphabet
          </a>
        </li>
        <li>
          <Link to="lessons" className="nav-link" data-view="lessons">
            Lessons
          </Link>
        </li>
        <li>
          <a href="#vocabulary" className="nav-link" data-view="vocabulary">
            Vocabulary
          </a>
        </li>
        <li>
          <a href="#greetings" className="nav-link" data-view="greetings">
            Greetings
          </a>
        </li>
        <li>
          <a href="#tonetrainer" className="nav-link" data-view="tonetrainer">
            Tone Trainer
          </a>
        </li>
        <li>
          <a href="#proverbs" className="nav-link" data-view="proverbs">
            Proverbs
          </a>
        </li>
        <li>
          <a href="#quizzes" className="nav-link" data-view="quizzes">
            Quizzes
          </a>
        </li>
        <li>
          <a href="#tutors" className="nav-link" data-view="tutors">
            Find a Tutor
          </a>
        </li>
      </ul>
    </nav>
  );
}
