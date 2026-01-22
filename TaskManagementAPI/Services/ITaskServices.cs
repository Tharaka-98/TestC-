using TaskManagementAPI.Models.Dto;

namespace TaskManagementAPI.Api.Services;

public interface ITaskServices
{
    Task<IEnumerable<ItemDto>> GetAllTasksAsync();
    Task<ItemDto?> GetItemByIdASync(int id);
    Task<ItemDto> CreateItemAsync(CreateItemDto createItemDto);
    Task<ItemDto?> UpdateItemAsync(int id, UpdateItemDto updateItemDto);
}
