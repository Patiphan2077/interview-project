using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using ExampleApi.Data;
using ExampleApi.Models;
using ExampleApi.Services;

namespace ExampleApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly IJwtService _jwtService;

    public AuthController(AppDbContext db, IJwtService jwtService)
    {
        _db = db;
        _jwtService = jwtService;
    }

    /// <summary>
    /// Register a new user (IT 02-2)
    /// </summary>
    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Username) ||
            string.IsNullOrWhiteSpace(request.Password))
            return BadRequest(new MessageResponse("Username and Password are required."));

        if (request.Password != request.ConfirmPassword)
            return BadRequest(new MessageResponse("Password and Confirm Password do not match."));

        if (request.Password.Length < 6)
            return BadRequest(new MessageResponse("Password must be at least 6 characters."));

        var exists = await _db.Users.AnyAsync(u => u.Username == request.Username);
        if (exists)
            return Conflict(new MessageResponse("Username already exists."));

        var user = new User
        {
            Username = request.Username,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password)
        };

        _db.Users.Add(user);
        await _db.SaveChangesAsync();

        return Ok(new MessageResponse("Registration successful."));
    }

    /// <summary>
    /// Login and receive JWT token (IT 02-1 → IT 02-3)
    /// </summary>
    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Username) ||
            string.IsNullOrWhiteSpace(request.Password))
            return BadRequest(new MessageResponse("Username and Password are required."));

        var user = await _db.Users.FirstOrDefaultAsync(u => u.Username == request.Username);
        if (user is null || !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
            return Unauthorized(new MessageResponse("Invalid username or password."));

        var token = _jwtService.GenerateToken(user);

        return Ok(new AuthResponse(token, user.Username));
    }

    /// <summary>
    /// Get current user info from JWT (IT 02-3)
    /// </summary>
    [Authorize]
    [HttpGet("me")]
    public IActionResult Me()
    {
        var username = User.Identity?.Name;
        return Ok(new { Username = username });
    }
}
