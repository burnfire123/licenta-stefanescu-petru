using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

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
    [JsonIgnore]
    public Publication? Publication { get; set; }
    public IdType PublicationId { get; set; }
}