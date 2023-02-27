using System.ComponentModel.DataAnnotations.Schema;

public class Publication: Entity {
    [Column()]
    public String? Name {get;set;}
    [Column()]
    public String? Url {get;set;}
}