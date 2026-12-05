using System.Net;
using System.Net.Http.Json;
using Xunit;

namespace Backend.Tests;

public class AuthTests : IClassFixture<TestWebApplicationFactory>
{
    private readonly HttpClient _client;

    public AuthTests(TestWebApplicationFactory factory)
    {
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task Register_ReturnSuccess()
    {
        //Arrange

        //Act
        var response = await _client.PostAsJsonAsync("/api/auth/register", new
        {
            Email = $"{Guid.NewGuid()}@test.nl",
            Wachtwoord = "Test123!"
        });

        //Assert
        Assert.True(response.IsSuccessStatusCode);
    }

    [Fact]
    public async Task Register_WithExistingEmail_ReturnsBadRequest()
    {
        var email = $"{Guid.NewGuid()}@test.nl";
        var registration = new
        {
            Email = email,
            Wachtwoord = "Test123!"
        };

        var firstResponse = await _client.PostAsJsonAsync("/api/auth/register", registration);
        Assert.Equal(HttpStatusCode.OK, firstResponse.StatusCode);

        var duplicateResponse = await _client.PostAsJsonAsync("/api/auth/register", registration);

        Assert.Equal(HttpStatusCode.BadRequest, duplicateResponse.StatusCode);
    }

    [Fact]
    public async Task Login_ReturnsSuccess()
    {
        var email = $"{Guid.NewGuid()}@test.nl";
        const string password = "Test123!";

        var registerResponse = await _client.PostAsJsonAsync("/api/auth/register", new
        {
            Email = email,
            Wachtwoord = password
        });
        Assert.Equal(HttpStatusCode.OK, registerResponse.StatusCode);

        var response = await _client.PostAsJsonAsync("/api/auth/login", new
        {
            Email = email,
            Wachtwoord = password
        });

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task Login_WithInvalidCredentials_Returns401()
    {
        // Arrange

        // Act
        var response = await _client.PostAsJsonAsync(
            "/api/auth/login",
            new
            {
                Email = "nietbestaand@test.nl",
                Wachtwoord = "FoutWachtwoord"
            });

        // Assert
        Assert.Equal(
            HttpStatusCode.Unauthorized,
            response.StatusCode);
    }

    [Fact]
    public async Task CurrentUser_ReturnsGuestRole_AndLogoutClearsSession()
    {
        var email = $"{Guid.NewGuid()}@test.nl";
        const string password = "Test123!";

        var registerResponse = await _client.PostAsJsonAsync("/api/auth/register", new
        {
            Email = email,
            Wachtwoord = password
        });
        Assert.Equal(HttpStatusCode.OK, registerResponse.StatusCode);

        var loginResponse = await _client.PostAsJsonAsync("/api/auth/login", new
        {
            Email = email,
            Wachtwoord = password
        });
        Assert.Equal(HttpStatusCode.OK, loginResponse.StatusCode);

        var currentUserResponse = await _client.GetAsync("/api/auth/me");
        Assert.Equal(HttpStatusCode.OK, currentUserResponse.StatusCode);
        var currentUser = await currentUserResponse.Content.ReadAsStringAsync();
        Assert.Contains(email, currentUser);
        Assert.Contains("Gast", currentUser);

        var logoutResponse = await _client.PostAsync("/api/auth/logout", content: null);
        Assert.Equal(HttpStatusCode.OK, logoutResponse.StatusCode);

        var afterLogoutResponse = await _client.GetAsync("/api/auth/me");
        Assert.Equal(HttpStatusCode.Unauthorized, afterLogoutResponse.StatusCode);
    }
}