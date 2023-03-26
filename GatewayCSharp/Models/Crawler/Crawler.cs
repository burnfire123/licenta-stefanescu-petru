using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

public enum CrawlerType
{
    PROGRAMATIC,
    ROBOTS_FILE,
    VISUAL
}
public class Crawler : Entity
{
    [Column()]
    public CrawlerType CrawlerType { get; set; }
    [JsonIgnore]
    public ICollection<Publication>? Publications { get; set; }
}