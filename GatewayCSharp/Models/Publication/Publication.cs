using System.ComponentModel.DataAnnotations.Schema;

class Publication: Entity {
    [Column()]
    public String? Name {get;set;}
    [Column()]
    public String? Url {get;set;}
}