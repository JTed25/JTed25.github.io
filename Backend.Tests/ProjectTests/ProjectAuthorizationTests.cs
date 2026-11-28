using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;

namespace Backend.Tests;

public class ProjectAuthorizationTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;

    public ProjectAuthorizationTests(WebApplicationFactory<Program> factory)
    {
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task CreateProject_WithoutLogin_Returns401()
    {
        var response = await _client.PostAsJsonAsync("/api/projects", new
        {
            Titel = "Test",
            Beschrijving = "Test",
            Categorie = "Backend",
            GitHubUrl = "https://github.com/test"
        });

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task UpdateProject_WithoutLogin_Returns401()
    {
        var response = await _client.PutAsJsonAsync("/api/projects/1", new
        {
            Titel = "Gewijzigd",
            Beschrijving = "Gewijzigde beschrijving",
            Categorie = "Backend",
            GitHubUrl = "https://github.com/test"
        });

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task DeleteProject_WithoutLogin_Returns401()
    {
        var response = await _client.DeleteAsync("/api/projects/1");

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }
}
