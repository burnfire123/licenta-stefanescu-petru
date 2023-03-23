interface IArticleService {
    Task<Article> AddArticle(Article data);
    Task<List<Article>> AllArticles{ get; }
    Task DeleteArticle(IdType id);
}