using System.ComponentModel.DataAnnotations.Schema;

public class Article : Entity
{
    [Column()]
    public String? Name {get;set;}
    [Column()]
    public String? Description{ get; set; }
    [Column()]
    public String[]? Content{ get; set; }
    [Column()]
    public String? Url { get; set; }
    public Publication? Publication { get; set; }
    public IdType PublicationId { get; set; }
}