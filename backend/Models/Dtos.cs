namespace ExampleApi.Models;

public record RegisterRequest(string Username, string Password, string ConfirmPassword);

public record LoginRequest(string Username, string Password);

public record AuthResponse(string Token, string Username);

public record MessageResponse(string Message);
