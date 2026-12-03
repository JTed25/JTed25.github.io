using System.Net;
using System.Net.Http.Json;
using Xunit;

namespace Backend.Tests;

public class ProjectAuthorizationTests : IClassFixture<TestWebApplicationFactory>
{
    private readonly HttpClient _client;

    public ProjectAuthorizationTests(TestWebApplicationFactory factory)
    {
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task CreateProject_WithoutLogin_Returns401()
    {
        //Arrange

        //Act
        var response = await _client.PostAsJsonAsync("/api/projects", new
        {
            Titel = "Test",
            Beschrijving = "Test",
            Categorie = "Backend",
            GitHubUrl = "https://github.com/test"
        });

        //Assert
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task UpdateProject_WithoutLogin_Returns401()
    {
        //Arrange

        //Act
        var response = await _client.PutAsJsonAsync("/api/projects/1", new
        {
            Titel = "Gewijzigd",
            Beschrijving = "Gewijzigde beschrijving",
            Categorie = "Backend",
            GitHubUrl = "https://github.com/test"
        });

        //Assert
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task DeleteProject_WithoutLogin_Returns401()
    {
        //Arrange

        //Act
        var response = await _client.DeleteAsync("/api/projects/1");

        //Assert
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task CreateProject_AsGuest_Returns403()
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

        var response = await _client.PostAsJsonAsync("/api/projects", new
        {
            Titel = "Test",
            Beschrijving = "Test",
            Categorie = "Backend",
            GitHubUrl = "https://github.com/test"
        });

        Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);
    }
}
