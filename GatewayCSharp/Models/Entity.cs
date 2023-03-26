global using IdType = System.Guid;

using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

public class Entity {
    [Column()]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    [Key()]
    public IdType Id {get;set;}
    public DateTime? CreatedAt { get; set; }
    public DateTime? UpdatedAt{ get; set; }
}