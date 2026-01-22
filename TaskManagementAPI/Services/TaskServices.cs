using LinqToDB;
using LinqToDB.Async;
using TaskManagementAPI.Data;
using TaskManagementAPI.Models;
using TaskManagementAPI.Models.Dto;

namespace TaskManagementAPI.Api.Services;

public class TaskServices : ITaskServices
{
    private readonly AppDataConnection _context;

    public TaskServices(AppDataConnection context)
    {
        _context = context;
    }

    public async Task<IEnumerable<ItemDto>> GetAllTasksAsync()
    {
        var items = await _context.Tasks.OrderByDescending(t => t.CreatedAt).ToListAsync();

        return items.Select(t => new ItemDto
        {
            Id = t.Id,
            Title = t.Title,
            Description = t.Description,
            IsCompleted = t.IsCompleted,
            CreatedAt = t.CreatedAt,
            UpdatedAt = t.UpdatedAt
        });
    }

    public async Task<ItemDto?> GetItemByIdASync(int id)
    {
        var item = await _context.Tasks.FirstOrDefaultAsync(t => t.Id == id);

        if (item == null)
            return null;

        return new ItemDto
        {
            Id = item.Id,
            Title = item.Title,
            Description = item.Description,
            IsCompleted = item.IsCompleted,
            CreatedAt = item.CreatedAt,
            UpdatedAt = item.UpdatedAt
        };
    }

    public async Task<ItemDto> CreateItemAsync(CreateItemDto createItemDto)
    {
        var item = new Models.Task
        {
            Title = createItemDto.Title,
            Description = createItemDto.Description,
        };

        await _context.InsertAsync(item);

        return new ItemDto
        {
            Id = item.Id,
            Title = item.Title,
            Description = item.Description,
            IsCompleted = item.IsCompleted,
            CreatedAt = item.CreatedAt,
            UpdatedAt = item.UpdatedAt
        };
    }

    public async Task<ItemDto?> UpdateItemAsync(int id, UpdateItemDto updateItemDto)
    {
        // Find the item by id Z
        var item = await _context.Tasks.FirstOrDefaultAsync(t => t.Id == id);
        if (item == null)
            return null;

        item.Title = updateItemDto.Title ?? item.Title;
        item.Description = updateItemDto.Description ?? item.Description;
        item.IsCompleted = updateItemDto.IsCompleted;
        item.UpdatedAt = DateTime.UtcNow;

        await _context.UpdateAsync(item);

        return new ItemDto
        {
            Id = item.Id,
            Title = item.Title,
            Description = item.Description,
            IsCompleted = item.IsCompleted,
            CreatedAt = item.CreatedAt,
            UpdatedAt = item.UpdatedAt
        };
    }

    public async Task<ItemDto?> DeleteItemAsync(int id)
    {
        // Find the item first
        var item = await _context.Tasks.FirstOrDefaultAsync(t => t.Id == id);
        if (item == null)
            return null;

        // Delete the item
        await _context.Tasks.Where(t => t.Id == id).DeleteAsync();

        // Return the deleted item as DTO
        return new ItemDto
        {
            Id = item.Id,
            Title = item.Title,
            Description = item.Description,
            IsCompleted = item.IsCompleted,
            CreatedAt = item.CreatedAt,
            UpdatedAt = item.UpdatedAt
        };
    }
}
