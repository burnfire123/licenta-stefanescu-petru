global using IdType = System.Guid;

using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

class Entity {
    [Column()]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    [Key()]
    public IdType Id {get;set;}
}