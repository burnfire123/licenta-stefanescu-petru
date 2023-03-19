global using IdType = System.Guid;

using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

public class Entity {
    [Column()]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    [Key()]
    public IdType Id {get;set;}
    [Timestamp]
    public byte[]? CreatedAt { get; set; }
}