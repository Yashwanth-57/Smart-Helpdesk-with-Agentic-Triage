const ArticleCard = ({ article }) => {
  return (
    <div className="article-card">
      <h4>{article.title}</h4>
      <p>{article.snippet}</p>
    </div>
  );
};

export default ArticleCard;

