import ArticleBody from "../components/Blog/ArticleBody";
import ArticleHeader from "../components/Blog/ArticleHeader";
import Footer from "../components/Blog/Footer";

import Navbar from "../components/Blog/Navbar";
import RecommendedArticles from "../components/Blog/RecommendedArticles";


export default function ArticlePage() {
  return (
    <main className="min-h-screen bg-white font-sans">
   <Navbar/> 
  <ArticleHeader/>
  <ArticleBody/>
  <RecommendedArticles/>
      {/* next sections go here */}
 <Footer/>
    </main>
  );
}