import course1 from "../../assets/course-1.jpg";
import course2 from "../../assets/course-2.jpg";
import course3 from "../../assets/course-3.jpg";
import course4 from "../../assets/course-4.jpg";
import course5 from "../../assets/course-5.jpg";
import course6 from "../../assets/course-6.jpg";
import course7 from "../../assets/course-7.jpg";
import course8 from "../../assets/course-8.jpg";

const images = [course1, course2, course3, course4, course5, course6, course7, course8];

// Replace with your real data.
const courses = [
  { id: 1, title: "Mastering ChatGPT for Developers", progress: 71, left: 3 },
  { id: 2, title: "React Native Bootcamp", progress: 45, left: 8 },
  { id: 3, title: "Full Stack Development", progress: 20, left: 16 },
  { id: 4, title: "UI/UX Design Basics", progress: 90, left: 1 },
  { id: 5, title: "Digital Marketing", progress: 60, left: 5 },
  { id: 6, title: "JavaScript Mastery", progress: 35, left: 11 },
  { id: 7, title: "Node.js Backend", progress: 55, left: 6 },
  { id: 8, title: "Tailwind CSS Crash Course", progress: 80, left: 2 },
];

export default function CourseProgressList({ onSeeAll }) {
  return (
    <section className="py-4 lg:py-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-white sm:text-2xl">Live Campaigns</h2>
        <button type="button" onClick={onSeeAll} className="shrink-0 text-sm font-medium text-[#7c53f6] hover:underline sm:text-base">
          See all &#8250;
        </button>
      </div>

      <ul tabIndex={0} aria-label="Live campaigns" className="flex max-h-80 flex-col gap-3 overflow-y-auto rounded-2xl border border-white/10 p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white lg:grid lg:max-h-[28rem] lg:auto-rows-max lg:grid-cols-2 lg:gap-4 lg:p-4">
        {courses.map((course) => (
          <li
            key={course.id}
            tabIndex={0}
            className="shrink-0 overflow-x-auto rounded-2xl bg-[#262626] lg:min-w-0 lg:border lg:border-white/10 lg:transition-colors lg:hover:border-[#7c53f6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
          >
            <div className="flex w-max min-w-full items-center gap-3 p-3 sm:gap-4 sm:p-4 lg:w-full">
              <img
                src={images[course.id - 1]}
                alt=""
                className="h-12 w-12 shrink-0 rounded-xl object-cover sm:h-16 sm:w-16"
              />
              <div className="whitespace-nowrap pr-2 lg:min-w-0 lg:flex-1">
                <h3 className="text-sm font-medium text-white sm:text-lg lg:truncate lg:text-base">{course.title}</h3>
                <p className="mt-1 text-xs text-neutral-400 sm:text-sm">
                  {course.progress}% complete &bull; {course.left} {course.left === 1 ? "lesson" : "lessons"} left
                </p>
                <div
                  role="progressbar"
                  aria-label={`${course.title} progress`}
                  aria-valuenow={course.progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-2 hidden h-1.5 overflow-hidden rounded-full bg-white/10 lg:block"
                >
                  <div className="h-full rounded-full bg-[#7c53f6]" style={{ width: `${course.progress}%` }} />
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}