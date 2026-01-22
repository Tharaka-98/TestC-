using Microsoft.AspNetCore.Mvc;
using TaskManagementAPI.Api.Services;
using TaskManagementAPI.Models.Dto;

namespace TaskManagementAPI.Controllers;

[ApiController]
[Route("api/[controller]")]

public class TaskController : ControllerBase
{
    private readonly ITaskServices _taskServices;
    private readonly ILogger<TaskController> _logger;

    // Constructor injection
    public TaskController(ITaskServices taskServices, ILogger<TaskController> logger)
    {
        _taskServices = taskServices;
        _logger = logger;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ItemDto>>> GetItems()
    {
        try
        {
            var items = await _taskServices.GetAllTasksAsync();
            return Ok(items);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving items");
            return StatusCode(500, "An error occurred while retrieving items");
        }
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ItemDto>> GetItem(int id)
    {
        try
        {
            var item = await _taskServices.GetItemByIdASync(id);
            if (item == null)
                return NotFound($"Item with ID {id} not found");

            return Ok(item);

        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving item");
            return StatusCode(500, "An error occurred while retrieving item");
        }

    }

    [HttpPost]
    public async Task<ActionResult<ItemDto>> CreateItem(CreateItemDto createItemDto)
    {
        try
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var item = await _taskServices.CreateItemAsync(createItemDto);
            return CreatedAtAction(nameof(GetItem), new { id = item.Id }, item);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error Creating item");
            return StatusCode(500, "An error occur while creating item");
        }
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<ItemDto>> UpdateItem(int id, UpdateItemDto updateItemDto)
    {
        try
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var item = await _taskServices.UpdateItemAsync(id, updateItemDto);
            if (item == null)
                return NotFound($"Item with ID {id} not found");

            return Ok(item);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error updating item");
            return StatusCode(500, "An error occur while updating item");
        }
    }

}