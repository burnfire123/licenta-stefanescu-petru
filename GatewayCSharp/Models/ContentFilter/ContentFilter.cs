using System.ComponentModel.DataAnnotations.Schema;

public enum ContentFilterType
{
    EXACT,
    REGEX
};
public enum OnMatchAction
{
    DELETE,
    ARCHIVE
};

public class ContentFilter: Entity {
    static readonly OnMatchAction PriorityAction = OnMatchAction.DELETE;
    [Column()]
    public ContentFilterType Type{ get; set; }
    [Column()]
    public OnMatchAction OnMatchAction{ get; set; }
}