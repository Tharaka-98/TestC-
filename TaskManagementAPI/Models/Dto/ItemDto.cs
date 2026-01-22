namespace TaskManagementAPI.Models.Dto;

public class ItemDto
{
    public int Id { get; set;}
    public string Title { get; set;} = string.Empty;
    public string? Description { get; set;}
    public bool IsCompleted { get; set;}
    public DateTime CreatedAt { get; set;}
    public DateTime UpdatedAt { get; set;}
}

public class CreateItemDto
{
    public string Title { get; set;} = string.Empty;
    public string? Description { get; set;}
}

public class UpdateItemDto
{
    public string? Title { get; set;}
    public string? Description { get; set;}
    public bool IsCompleted { get; set;}
}

