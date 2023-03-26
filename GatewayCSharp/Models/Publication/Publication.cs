using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

public class Publication: Entity {
    [Column()]
    public String? Name {get;set;}
    [Column()]
    public String? Description{ get; set; }
    [Column()]
    public String? Url {get;set;}
    [JsonIgnore]
    public ICollection<Article>? Articles { get; set; }
    [JsonIgnore]
    public Crawler? Crawler{ get; set; }
    public IdType? CrawlerId{ get; set; }
}