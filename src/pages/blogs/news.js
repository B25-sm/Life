import ArticleGrid from "@/components/newsComponents/ArticleGrid";
import FeaturedArticle from "@/components/newsComponents/FeaturedArticle";
import NewsHeader from "@/components/newsComponents/NewsHeader";
import Pagination from "@/components/newsComponents/Pagination";

const NewsPage = () => {
    return (
      <main id="main-content">
        <NewsHeader />
        <div className="container">
          <FeaturedArticle />
          <ArticleGrid />
          <Pagination />
        </div>
      </main>
    );
  };
  
  export default NewsPage;