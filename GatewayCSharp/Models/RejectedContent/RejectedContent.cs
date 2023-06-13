using System.ComponentModel.DataAnnotations.Schema;

public class RejectedContent: Entity {
    [Column()]
    public IdType ArticleId{ get; set; }
    [Column()]
    public IdType ContentFilterId{ get; set; }
    [Column()]
    public string? Content{ get; set; }
}