import course1 from "../../assets/course-1.jpg";
import course2 from "../../assets/course-2.jpg";
import course3 from "../../assets/course-3.jpg";
import course4 from "../../assets/course-4.jpg";
import course5 from "../../assets/course-5.jpg";
import course6 from "../../assets/course-6.jpg";
import course7 from "../../assets/course-7.jpg";
import course8 from "../../assets/course-8.jpg";

const courses = [
  { id: 1, image: course1, title: "React Native Bootcamp", price: 299.9, color: "from-blue-800 to-indigo-500" },
  { id: 2, image: course2, title: "Full Stack Development", price: 299.9, color: "from-fuchsia-800 to-pink-400" },
  { id: 3, image: course3, title: "UI/UX Design Basics", price: 199.9, color: "from-violet-800 to-purple-400" },
  { id: 4, image: course4, title: "Digital Marketing", price: 149.9, color: "from-orange-800 to-amber-400" },
  { id: 5, image: course5, title: "JavaScript Mastery", price: 179.9, color: "from-yellow-700 to-yellow-400" },
  { id: 6, image: course6, title: "Node.js Backend", price: 249.9, color: "from-emerald-800 to-green-400" },
  { id: 7, image: course7, title: "Tailwind CSS Crash Course", price: 99.9, color: "from-cyan-800 to-sky-400" },
  { id: 8, image: course8, title: "Python for Beginners", price: 129.9, color: "from-slate-700 to-blue-400" },
];

export default function FeaturedCourses({ onSeeAll, onSelect }) {
  return (
    <section className="py-4 lg:py-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-white sm:text-2xl">Previous campaign</h2>
        <button type="button" onClick={onSeeAll} className="shrink-0 text-sm font-medium text-[#7c53f6] hover:underline sm:text-base">
          See all &#8250;
        </button>
      </div>

      <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:pb-0">
        {courses.map((course) => (
          <li key={course.id} className="w-[65%] shrink-0 snap-start sm:w-[42%] md:w-[31%] lg:w-auto">
            <button
              type="button"
              onClick={() => onSelect?.(course)}
              className="flex h-full w-full flex-col overflow-hidden rounded-2xl bg-[#262626] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white lg:border lg:border-white/10 lg:transition lg:hover:-translate-y-1 lg:hover:border-[#7c53f6]"
            >
              <div className={`aspect-[4/5] w-full lg:aspect-square bg-gradient-to-br ${course.color}`}>
                {course.image && <img src={course.image} alt={course.title} loading="lazy" className="h-full w-full object-cover" />}
              </div>
              <div className="w-full p-3 lg:p-4">
                <h3 className="truncate text-sm font-medium text-white sm:text-base">{course.title}</h3>
                <p className="mt-1 text-sm font-semibold text-[#7c53f6]">${course.price.toFixed(2)}</p>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}