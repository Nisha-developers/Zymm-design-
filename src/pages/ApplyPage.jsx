import BottomNav from "../components/Apply/BottomNav";
import CategoryTabs from "../components/Apply/CategoryTabs";
import CourseProgressList from "../components/Apply/CourseProgressList";
import FeaturedCourses from "../components/Apply/FeaturedCourses";
import Navbar from "../components/Apply/Navbar";
export default function ApplyPage() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <CategoryTabs/>
        <FeaturedCourses/>
        <CourseProgressList/>
      </main>
      <BottomNav/>
    </div>
  );
}